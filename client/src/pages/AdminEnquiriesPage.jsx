import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';
import {
  Home,
  Building2,
  Users,
  Mail,
  Calendar,
  Tag,
  MessageSquare,
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  Check,
  Clock,
  Undo2,
  Filter,
  Hourglass,
  CheckCircle2,
  Eye,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/admin/dashboard' },
  { id: 'properties', label: 'Properties', icon: Building2, to: '/admin/properties' },
  { id: 'users', label: 'Users', icon: Users, to: '/admin/users' },
  {
    id: 'enquiries',
    label: 'Enquiries',
    icon: Mail,
    to: '/admin/enquiries',
    active: true,
  },
  { id: 'bookings', label: 'Bookings', icon: Calendar, to: '/admin/bookings' },
  { id: 'sell-requests', label: 'Sell Requests', icon: Tag, to: '/admin/sell-requests' },
  {
    id: 'messages',
    label: 'Messages',
    icon: MessageSquare,
    to: '/contact',
    badgeCount: 3,
  },
  { id: 'settings', label: 'Settings', icon: Settings, to: '/admin/settings' },
];

const enquiryKpis = [
  {
    id: 'total',
    label: 'Total Enquiries',
    value: '342',
    delta: '↑+12%',
    iconBg: 'bg-blue-100 text-blue-600',
    tint: 'from-blue-50/75 to-white',
    stroke: '#3b82f6',
    sparkPoints: '4,26 20,21 36,24 52,13 68,17 84,7 100,11',
    icon: Mail,
  },
  {
    id: 'resolved',
    label: 'Resolved',
    value: '198',
    delta: '↑+8%',
    iconBg: 'bg-emerald-100 text-emerald-600',
    tint: 'from-emerald-50/75 to-white',
    stroke: '#10b981',
    sparkPoints: '4,25 22,19 38,22 56,12 74,16 90,8 100,12',
    icon: Check,
  },
  {
    id: 'pending',
    label: 'Pending',
    value: '112',
    delta: '↑+14%',
    iconBg: 'bg-amber-100 text-amber-600',
    tint: 'from-amber-50/75 to-white',
    stroke: '#f59e0b',
    sparkPoints: '4,26 18,18 34,21 52,10 70,15 86,6 100,10',
    icon: Clock,
  },
  {
    id: 'in-progress',
    label: 'In Progress',
    value: '32',
    delta: '↑+6%',
    iconBg: 'bg-purple-100 text-purple-600',
    tint: 'from-purple-50/75 to-white',
    stroke: '#8b5cf6',
    sparkPoints: '4,24 20,20 38,14 54,18 72,9 88,13 100,7',
    icon: Undo2,
  },
];

const StatusBadge = ({ status }) => {
  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue-600 border border-blue-200/80 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">
        <Hourglass className="w-3 h-3" />
        <span>In Progress</span>
      </span>
    );
  }
  if (status === 'Resolved') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/80 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">
        <CheckCircle2 className="w-3 h-3 fill-emerald-600 text-white" />
        <span>Resolved</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-600 border border-amber-200/80 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">
      <Clock className="w-3 h-3" />
      <span>Pending</span>
    </span>
  );
};

const normalizeEnquiry = (enquiry) => {
  const submittedAt = new Date(enquiry.createdAt);
  return {
    ...enquiry,
    id: enquiry._id,
    date: submittedAt.toLocaleDateString('en-IN'),
    time: submittedAt.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    dayNum: submittedAt.getDate(),
    phone: enquiry.phone || '',
  };
};

const AdminEnquiriesPage = () => {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [apiError, setApiError] = useState('');
  const [headerSearch, setHeaderSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [statusInput, setStatusInput] = useState('All Status');
  const [propertyInput, setPropertyInput] = useState('All Properties');
  const [periodInput, setPeriodInput] = useState('last-30');

  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    status: 'All Status',
    property: 'All Properties',
    period: 'last-30',
  });
  const [appliedAt, setAppliedAt] = useState(() => Date.now());

  const [currentPage, setCurrentPage] = useState(1);
  const [viewingEnquiry, setViewingEnquiry] = useState(null);
  const [editingEnquiry, setEditingEnquiry] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    property: '',
    message: '',
    status: 'Pending',
  });
  const [deletingEnquiry, setDeletingEnquiry] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const loadEnquiries = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/enquiries`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load enquiries.');
        if (!cancelled) setEnquiries(data.enquiries.map(normalizeEnquiry));
      } catch (error) {
        if (!cancelled) setApiError(error.message || 'Unable to load enquiries.');
      }
    };

    loadEnquiries();
    return () => {
      cancelled = true;
    };
  }, []);

  const propertyOptions = useMemo(() => {
    const unique = Array.from(new Set(enquiries.map((e) => e.property)));
    return ['All Properties', ...unique];
  }, [enquiries]);

  const handleApplyFilter = () => {
    setAppliedFilters({
      search: searchInput,
      status: statusInput,
      property: propertyInput,
      period: periodInput,
    });
    setAppliedAt(Date.now());
    setCurrentPage(1);
  };

  const filteredEnquiries = useMemo(() => {
    const combinedQuery = `${headerSearch} ${appliedFilters.search}`
      .trim()
      .toLowerCase();

    return enquiries.filter((item) => {
      const matchesQuery =
        !combinedQuery ||
        item.name.toLowerCase().includes(combinedQuery) ||
        item.email.toLowerCase().includes(combinedQuery) ||
        item.phone.toLowerCase().includes(combinedQuery) ||
        item.property.toLowerCase().includes(combinedQuery) ||
        item.message.toLowerCase().includes(combinedQuery);

      const matchesStatus =
        appliedFilters.status === 'All Status' ||
        item.status === appliedFilters.status;

      const matchesProperty =
        appliedFilters.property === 'All Properties' ||
        item.property === appliedFilters.property;

      const ageInDays =
        (appliedAt - new Date(item.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      const matchesPeriod =
        (appliedFilters.period === 'last-30' && ageInDays >= 0 && ageInDays <= 30) ||
        (appliedFilters.period === 'last-7' && ageInDays >= 0 && ageInDays <= 7) ||
        (appliedFilters.period === 'last-3' && ageInDays >= 0 && ageInDays <= 3);

      return matchesQuery && matchesStatus && matchesProperty && matchesPeriod;
    });
  }, [enquiries, headerSearch, appliedFilters, appliedAt]);

  const openEditModal = (item) => {
    setEditingEnquiry(item);
    setEditForm({
      name: item.name,
      email: item.email,
      phone: item.phone,
      property: item.property,
      message: item.message,
      status: item.status,
    });
  };

  const handleUpdateEnquiry = async (e) => {
    e.preventDefault();
    if (!editingEnquiry) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/enquiries/${editingEnquiry.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
          body: JSON.stringify({
            name: editForm.name.trim(),
            email: editForm.email.trim(),
            phone: editForm.phone.trim(),
            property: editForm.property.trim(),
            message: editForm.message.trim(),
            status: editForm.status,
          }),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update enquiry.');
      setEnquiries((prev) =>
        prev.map((row) =>
          row.id === editingEnquiry.id ? normalizeEnquiry(data.enquiry) : row
        )
      );
      setApiError('');
      setEditingEnquiry(null);
    } catch (error) {
      setApiError(error.message || 'Unable to update enquiry.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingEnquiry) return;
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/enquiries/${deletingEnquiry.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete enquiry.');
      setEnquiries((prev) =>
        prev.filter((row) => row.id !== deletingEnquiry.id)
      );
      setApiError('');
      setDeletingEnquiry(null);
    } catch (error) {
      setApiError(error.message || 'Unable to delete enquiry.');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F4F5F7] text-gray-900 flex">
      {/* Left Dark Navigation Sidebar */}
      <aside className="hidden lg:flex lg:w-60 xl:w-64 shrink-0 bg-[#12161f] text-white flex-col justify-between p-4 select-none">
        <div>
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 px-2 py-2 mb-5"
          >
            <div className="w-10 h-10 rounded-xl border-2 border-[#E3B35C] bg-[#1a202c] flex items-center justify-center shrink-0">
              <Home className="w-5 h-5 text-[#E3B35C]" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight leading-none">
                Real<span className="text-[#E3B35C]">Estate</span>
              </p>
              <p className="text-[11px] text-white/70 mt-1">Admin Panel</p>
            </div>
          </Link>

          <nav className="space-y-1">
            {sidebarLinks.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors ${
                    item.active
                      ? 'bg-[#2b271c] text-white font-bold border border-[#E3B35C]/25'
                      : 'text-white/80 hover:bg-white/5 hover:text-white font-medium'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <IconComp
                      className={`w-4 h-4 shrink-0 ${
                        item.active ? 'text-[#E3B35C]' : 'text-white/75'
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>

                  {item.badgeCount && (
                    <span className="w-5 h-5 rounded-full bg-[#ef4444] text-white text-[10px] font-extrabold flex items-center justify-center">
                      {item.badgeCount}
                    </span>
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => navigate('/admin/login')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-white/80 hover:bg-white/5 hover:text-white font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-white/75 shrink-0" />
              <span>Logout</span>
            </button>
          </nav>
        </div>

        <div className="pt-6 space-y-4">
          <div className="relative rounded-2xl bg-[#181d28] border border-white/10 p-4 overflow-hidden">
            <svg
              viewBox="0 0 220 95"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-20 mb-2"
            >
              <path
                d="M15 92V48L36 38V92M46 92V24L72 12L94 24V92M104 92V42L128 30V92M138 92V18L164 6L186 18V92"
                stroke="#D6A64F"
                strokeWidth="1.5"
              />
              <path
                d="M24 58H28M24 66H28M56 36H60M56 46H60M66 36H70M66 46H70M148 30H152M148 40H152M158 30H162M158 40H162"
                stroke="#D6A64F"
                strokeWidth="1.4"
              />
            </svg>

            <p className="text-sm font-extrabold text-white leading-snug">
              Build a <br />
              Better Future <br />
              <span className="text-xs font-medium text-white/75">
                with RealEstate
              </span>
            </p>
            <span className="mt-2 block w-14 h-[2.5px] rounded-full bg-[#E3B35C]" />
          </div>

          <p className="text-[11px] text-white/55 px-1 leading-relaxed">
            © 2026 RealEstate. <br />
            All Rights Reserved.
          </p>
        </div>
      </aside>

      {/* Main Enquiries Management Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={headerSearch}
              onChange={(e) => setHeaderSearch(e.target.value)}
              placeholder="Search enquiries..."
              className="w-full rounded-full bg-[#F3F4F6] border border-transparent focus:border-[#E3B35C] focus:bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-800 cursor-pointer"
            >
              <Bell className="w-5 h-5 fill-gray-800" />
              <span className=" -top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#ef4444] text-white text-[10px] font-extrabold flex items-center justify-center">
                3
              </span>
            </button>

            <div className="flex items-center gap-2.5 pl-1">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80"
                  alt="Admin Avatar"
                  className="w-9 h-9 rounded-full object-cover object-top border border-gray-200"
                />
                <span className="bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-xs font-extrabold text-gray-950">Admin</p>
                <p className="text-[11px] text-gray-500">Super Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="p-4 sm:p-6 lg:px-7 space-y-5">
          {apiError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {apiError}
            </div>
          )}
          {/* Hero Banner */}
          <section className="relative rounded-2xl overflow-hidden bg-[#141923] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
              alt="Enquiries Management Banner"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0e121a]/95 via-[#111622]/75 to-[#111622]/35" />

            <div className="relative z-10">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                En<span className="text-[#E3B35C]">quiries</span>
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                View and manage all enquiries from users.
              </p>
              <span className="mt-2.5 block w-20 h-[2.5px] rounded-full bg-[#E3B35C]" />
            </div>
          </section>

          {/* 4 KPI Cards Row */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {enquiryKpis.map((card) => {
              const IconComp = card.icon;
              const value =
                card.id === 'total'
                  ? enquiries.length
                  : enquiries.filter((item) =>
                      card.id === 'in-progress'
                        ? item.status === 'In Progress'
                        : item.status.toLowerCase() === card.id
                    ).length;
              return (
                <div
                  key={card.id}
                  className={`rounded-2xl bg-gradient-to-br ${card.tint} border border-gray-200/80 px-4 py-3.5 shadow-2xs flex items-center justify-between gap-3`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-gray-600 truncate">
                        {card.label}
                      </p>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-xl font-extrabold text-gray-950">
                          {value}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Filter & Search Toolbar */}
          <section className="bg-white rounded-2xl border border-gray-200/80 p-3 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Status Dropdown */}
              <select
                value={statusInput}
                onChange={(e) => setStatusInput(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                <option value="All Status">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              {/* Property Dropdown */}
              <select
                value={propertyInput}
                onChange={(e) => setPropertyInput(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                {propertyOptions.map((propName) => (
                  <option key={propName} value={propName}>
                    {propName}
                  </option>
                ))}
              </select>

              {/* Date Range Dropdown */}
              <div className="relative inline-flex items-center">
                <Calendar className="w-3.5 h-3.5 text-gray-700 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Enquiry Date Range"
                  value={periodInput}
                  onChange={(e) => setPeriodInput(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white pl-8 pr-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  <option value="last-30">Last 30 Days</option>
                  <option value="last-7">Last 7 Days</option>
                  <option value="last-3">Last 3 Days</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search Box */}
              <div className="relative min-w-[220px] flex-1 sm:flex-initial">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchInput(val);
                    setAppliedFilters((prev) => ({ ...prev, search: val }));
                  }}
                  placeholder="Search by name, email or phone..."
                  className="w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#E3B35C] focus:outline-none"
                />
              </div>

              {/* Filter Button */}
              <button
                type="button"
                onClick={handleApplyFilter}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-4 py-2 shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                <Filter className="w-3.5 h-3.5 fill-white" />
                <span>Filter</span>
              </button>
            </div>
          </section>

          {/* Enquiries Table Card */}
          <section className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FA] border-b border-gray-200/80 text-[11px] font-bold text-gray-700">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-3">Name</th>
                    <th className="py-3 px-3">Email</th>
                    <th className="py-3 px-3">Phone</th>
                    <th className="py-3 px-3">Property</th>
                    <th className="py-3 px-3">Message</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Date</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {filteredEnquiries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={9}
                        className="py-8 px-4 text-center text-gray-500 font-semibold"
                      >
                        No enquiries match your filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((item, idx) => (
                      <tr
                        key={item.id}
                        className="hover:bg-amber-50/20 transition-colors"
                      >
                        <td className="py-2.5 px-4 font-medium text-gray-700">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-gray-900 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold inline-flex items-center justify-center border border-amber-200 shrink-0">
                              {item.name
                                .split(' ')
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join('')
                                .toUpperCase()}
                            </span>
                            <span>{item.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {item.email}
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {item.phone}
                        </td>
                        <td className="py-2.5 px-3 text-gray-800 font-medium whitespace-nowrap">
                          {item.property}
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 max-w-[210px] truncate">
                          {item.message}
                        </td>
                        <td className="py-2.5 px-3">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap leading-snug">
                          <div>{item.date}</div>
                          <div className="text-[11px] text-gray-500">
                            {item.time}
                          </div>
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setViewingEnquiry(item)}
                              aria-label={`View Enquiry from ${item.name}`}
                              className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              aria-label={`Edit Enquiry from ${item.name}`}
                              className="w-7 h-7 rounded-lg bg-blue-50/70 hover:bg-blue-100 text-blue-600 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeletingEnquiry(item)}
                              aria-label={`Delete Enquiry from ${item.name}`}
                              className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer Summary & Pagination */}
            <div className="px-4 sm:px-5 py-3.5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <p className="text-gray-600 font-medium">
                Showing <span className="font-bold text-gray-900">1</span> to{' '}
                <span className="font-bold text-gray-900">
                  {filteredEnquiries.length}
                </span>{' '}
                of <span className="font-bold text-gray-900">342</span> enquiries
              </p>

              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous Page"
                  className="w-8 h-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {[1, 2, 3].map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold inline-flex items-center justify-center cursor-pointer ${
                      currentPage === pageNum
                        ? 'bg-[#F2A91E] text-white shadow-2xs'
                        : 'border border-gray-200 bg-white text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <span className="px-1.5 text-gray-500">...</span>

                <button
                  type="button"
                  onClick={() => setCurrentPage(43)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center cursor-pointer ${
                    currentPage === 43
                      ? 'bg-[#F2A91E] text-white shadow-2xs'
                      : 'border border-gray-200 bg-white text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  43
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(43, p + 1))}
                  aria-label="Next Page"
                  className="w-8 h-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* VIEW ENQUIRY MODAL */}
      {viewingEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <img
                  src={viewingEnquiry.avatar}
                  alt={viewingEnquiry.name}
                  className="w-11 h-11 rounded-full object-cover object-top border border-gray-200"
                />
                <div>
                  <h3 className="text-base font-extrabold text-gray-950">
                    {viewingEnquiry.name}
                  </h3>
                  <p className="text-xs text-gray-500">{viewingEnquiry.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewingEnquiry(null)}
                aria-label="Close Enquiry Details"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Phone</span>
                <span className="font-bold text-gray-900">
                  {viewingEnquiry.phone}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Property</span>
                <span className="font-bold text-gray-900">
                  {viewingEnquiry.property}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Status</span>
                <StatusBadge status={viewingEnquiry.status} />
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Submitted At</span>
                <span className="font-bold text-gray-900">
                  {viewingEnquiry.date} • {viewingEnquiry.time}
                </span>
              </div>
              <div className="pt-1">
                <p className="text-gray-500 font-medium mb-1">Message</p>
                <p className="rounded-xl bg-gray-50 border border-gray-200/80 p-3 text-gray-800 leading-relaxed">
                  {viewingEnquiry.message}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = viewingEnquiry;
                  setViewingEnquiry(null);
                  openEditModal(target);
                }}
                className="rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-bold px-4 py-2 cursor-pointer"
              >
                Update Status
              </button>
              <button
                type="button"
                onClick={() => setViewingEnquiry(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT ENQUIRY MODAL */}
      {editingEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                <h3 className="text-base font-extrabold text-gray-950">
                  Edit &amp; Update Enquiry
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingEnquiry(null)}
                aria-label="Close Edit Enquiry"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateEnquiry} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  User Name
                </label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.property}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        property: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={editForm.message}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingEnquiry(null)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-4 py-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE ENQUIRY CONFIRMATION MODAL */}
      {deletingEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 text-red-600 mb-2">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-950">
                Delete Enquiry?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Are you sure you want to delete the enquiry from{' '}
              <span className="font-extrabold text-gray-950">
                {deletingEnquiry.name}
              </span>{' '}
              for <span className="font-bold text-gray-900">{deletingEnquiry.property}</span>?
            </p>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeletingEnquiry(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#dc2626] hover:bg-red-700 text-white text-xs font-extrabold px-4 py-2 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiriesPage;