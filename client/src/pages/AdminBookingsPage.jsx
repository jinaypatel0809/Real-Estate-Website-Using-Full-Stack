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
  X,
  CheckCircle2,
  XCircle,
  Download,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/admin/dashboard' },
  { id: 'properties', label: 'Properties', icon: Building2, to: '/admin/properties' },
  { id: 'users', label: 'Users', icon: Users, to: '/admin/users' },
  { id: 'enquiries', label: 'Enquiries', icon: Mail, to: '/admin/enquiries' },
  {
    id: 'bookings',
    label: 'Bookings',
    icon: Calendar,
    to: '/admin/bookings',
    active: true,
  },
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

const bookingKpis = [
  {
    id: 'total',
    label: 'Total Bookings',
    value: '274',
    delta: '↑+12%',
    iconBg: 'bg-blue-100 text-blue-600',
    tint: 'from-blue-50/75 to-white',
    stroke: '#3b82f6',
    sparkPoints: '4,26 20,21 36,24 52,13 68,17 84,7 100,11',
    icon: Calendar,
  },
  {
    id: 'confirmed',
    label: 'Confirmed',
    value: '201',
    delta: '↑+10%',
    iconBg: 'bg-emerald-100 text-emerald-600',
    tint: 'from-emerald-50/75 to-white',
    stroke: '#10b981',
    sparkPoints: '4,25 22,19 38,22 56,12 74,16 90,8 100,12',
    icon: Check,
  },
  {
    id: 'pending',
    label: 'Pending',
    value: '48',
    delta: '↑+8%',
    iconBg: 'bg-amber-100 text-amber-600',
    tint: 'from-amber-50/75 to-white',
    stroke: '#f59e0b',
    sparkPoints: '4,26 18,18 34,21 52,10 70,15 86,6 100,10',
    icon: Clock,
  },
  {
    id: 'cancelled',
    label: 'Cancelled',
    value: '25',
    delta: '↑+5%',
    iconBg: 'bg-purple-100 text-purple-600',
    tint: 'from-purple-50/75 to-white',
    stroke: '#8b5cf6',
    sparkPoints: '4,24 20,20 38,14 54,18 72,9 88,13 100,7',
    icon: X,
  },
];

const formatIndianRupees = (num) => {
  const parsed = Number(num);
  if (!Number.isFinite(parsed) || parsed <= 0) return '₹ 0';
  return `₹ ${parsed.toLocaleString('en-IN')}`;
};

const normalizeBooking = (booking) => ({
  ...booking,
  id: booking._id,
  amountNumeric: Number(booking.amountNumeric),
  amountLabel: booking.amountLabel || formatIndianRupees(booking.amountNumeric),
});

const BookingStatusBadge = ({ status }) => {
  if (status === 'Pending') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue-600 border border-blue-200/80 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">
        <Clock className="w-3 h-3" />
        <span>Pending</span>
      </span>
    );
  }
  if (status === 'Cancelled') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200/80 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">
        <XCircle className="w-3 h-3 fill-orange-500 text-white" />
        <span>Cancelled</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/80 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap">
      <CheckCircle2 className="w-3 h-3 fill-emerald-600 text-white" />
      <span>Confirmed</span>
    </span>
  );
};

const AdminBookingsPage = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [apiError, setApiError] = useState('');
  const [headerSearch, setHeaderSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('All Dates');
  const [propertyFilter, setPropertyFilter] = useState('All Properties');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [dateRangeText, setDateRangeText] = useState('');
  const [appliedRangeText, setAppliedRangeText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [viewingBooking, setViewingBooking] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);
  const [editForm, setEditForm] = useState({
    propertyTitle: '',
    propertyLocation: '',
    userName: '',
    userEmail: '',
    bookingDate: '',
    checkInDate: '',
    amountNumeric: '',
    status: 'Confirmed',
  });
  const [deletingBooking, setDeletingBooking] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const loadBookings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/bookings`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load bookings.');
        if (!cancelled) setBookings(data.bookings.map(normalizeBooking));
      } catch (error) {
        if (!cancelled) setApiError(error.message || 'Unable to load bookings.');
      }
    };

    loadBookings();
    return () => {
      cancelled = true;
    };
  }, []);

  const propertyOptions = useMemo(() => {
    const unique = Array.from(new Set(bookings.map((b) => b.propertyTitle)));
    return ['All Properties', ...unique];
  }, [bookings]);

  const dateOptions = useMemo(() => {
    const unique = Array.from(new Set(bookings.map((b) => b.bookingDate)));
    return ['All Dates', ...unique];
  }, [bookings]);

  const handleSearchClick = () => {
    setAppliedRangeText(dateRangeText.trim());
    setCurrentPage(1);
  };

  const filteredBookings = useMemo(() => {
    const q = `${headerSearch} ${appliedRangeText}`.trim().toLowerCase();

    return bookings.filter((item) => {
      const matchesQuery =
        !q ||
        item.propertyTitle.toLowerCase().includes(q) ||
        item.propertyLocation.toLowerCase().includes(q) ||
        item.userName.toLowerCase().includes(q) ||
        item.userEmail.toLowerCase().includes(q) ||
        item.bookingDate.toLowerCase().includes(q) ||
        item.checkInDate.toLowerCase().includes(q);

      const matchesDate =
        dateFilter === 'All Dates' || item.bookingDate === dateFilter;

      const matchesProperty =
        propertyFilter === 'All Properties' ||
        item.propertyTitle === propertyFilter;

      const matchesStatus =
        statusFilter === 'All Status' || item.status === statusFilter;

      return matchesQuery && matchesDate && matchesProperty && matchesStatus;
    });
  }, [bookings, headerSearch, appliedRangeText, dateFilter, propertyFilter, statusFilter]);

  const openEditModal = (item) => {
    setEditingBooking(item);
    setEditForm({
      propertyTitle: item.propertyTitle,
      propertyLocation: item.propertyLocation,
      userName: item.userName,
      userEmail: item.userEmail,
      bookingDate: item.bookingDate,
      checkInDate: item.checkInDate,
      amountNumeric: String(item.amountNumeric),
      status: item.status,
    });
  };

  const handleUpdateBooking = async (e) => {
    e.preventDefault();
    if (!editingBooking) return;

    const numericAmount =
      Number(editForm.amountNumeric) || editingBooking.amountNumeric;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/bookings/${editingBooking.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
          body: JSON.stringify({
            ...editForm,
            amountNumeric: numericAmount,
            amountLabel: formatIndianRupees(numericAmount),
          }),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update booking.');
      setBookings((prev) =>
        prev.map((row) =>
          row.id === editingBooking.id ? normalizeBooking(data.booking) : row
        )
      );
      setApiError('');
      setEditingBooking(null);
    } catch (error) {
      setApiError(error.message || 'Unable to update booking.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingBooking) return;
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/bookings/${deletingBooking.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete booking.');
      setBookings((prev) => prev.filter((row) => row.id !== deletingBooking.id));
      setApiError('');
      setDeletingBooking(null);
    } catch (error) {
      setApiError(error.message || 'Unable to delete booking.');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      '#',
      'Property',
      'Location',
      'User',
      'Email',
      'Booking Date',
      'Check-in Date',
      'Total Amount',
      'Status',
    ];
    const rows = filteredBookings.map((b, idx) => [
      idx + 1,
      `"${b.propertyTitle}"`,
      `"${b.propertyLocation}"`,
      `"${b.userName}"`,
      `"${b.userEmail}"`,
      `"${b.bookingDate}"`,
      `"${b.checkInDate}"`,
      `"${b.amountLabel}"`,
      `"${b.status}"`,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'realestate-bookings.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

      {/* Main Bookings Management Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={headerSearch}
              onChange={(e) => setHeaderSearch(e.target.value)}
              placeholder="Search bookings, users, or properties..."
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

        {/* Main Content */}
        <main className="p-4 sm:p-6 lg:px-7 space-y-5">
          {apiError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {apiError}
            </div>
          )}
          {/* Hero Banner */}
          <section className="relative rounded-2xl overflow-hidden bg-[#141923] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80"
              alt="Bookings Management Banner"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0e121a]/95 via-[#111622]/75 to-[#111622]/35" />

            <div className="relative z-10">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Book<span className="text-[#E3B35C]">ings</span>
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                Manage all property bookings from here.
              </p>
              <span className="mt-2.5 block w-20 h-[2.5px] rounded-full bg-[#E3B35C]" />
            </div>
          </section>

          {/* 4 KPI Cards Row */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {bookingKpis.map((card) => {
              const IconComp = card.icon;
              const value =
                card.id === 'total'
                  ? bookings.length
                  : bookings.filter(
                      (booking) => booking.status.toLowerCase() === card.id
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

          {/* Filter, Search & Export Toolbar */}
          <section className="bg-white rounded-2xl border border-gray-200/80 p-3 shadow-2xs flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* All Dates Dropdown */}
              <div className="relative inline-flex items-center">
                <Calendar className="w-3.5 h-3.5 text-gray-700 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Filter by Date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white pl-8 pr-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  {dateOptions.map((dt) => (
                    <option key={dt} value={dt}>
                      {dt}
                    </option>
                  ))}
                </select>
              </div>

              {/* All Properties Dropdown */}
              <div className="relative inline-flex items-center">
                <Home className="w-3.5 h-3.5 text-gray-700 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Filter by Property"
                  value={propertyFilter}
                  onChange={(e) => setPropertyFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white pl-8 pr-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  {propertyOptions.map((prop) => (
                    <option key={prop} value={prop}>
                      {prop}
                    </option>
                  ))}
                </select>
              </div>

              {/* All Status Dropdown */}
              <div className="relative inline-flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-gray-700 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Filter by Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white pl-8 pr-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  <option value="All Status">All Status</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Select Date Range / Keyword Input */}
              <div className="relative min-w-[200px] flex-1 sm:flex-initial">
                <Calendar className="w-3.5 h-3.5 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={dateRangeText}
                  onChange={(e) => setDateRangeText(e.target.value)}
                  placeholder="Select Date Range"
                  className="w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 py-2 text-xs text-gray-900 placeholder:text-gray-600 focus:border-[#E3B35C] focus:outline-none"
                />
              </div>

              {/* Search Button */}
              <button
                type="button"
                onClick={handleSearchClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-4 py-2 shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Search</span>
              </button>

              {/* Export Button */}
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-900 text-xs font-bold px-3.5 py-2 shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
            </div>
          </section>

          {/* Bookings Table Card */}
          <section className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FA] border-b border-gray-200/80 text-[11px] font-bold text-gray-700">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-3">Property</th>
                    <th className="py-3 px-3">User</th>
                    <th className="py-3 px-3">Booking Date</th>
                    <th className="py-3 px-3">Check-in Date</th>
                    <th className="py-3 px-3">Total Amount</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="py-8 px-4 text-center text-gray-500 font-semibold"
                      >
                        No bookings match your search or filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((item, idx) => (
                      <tr
                        key={item.id}
                        className="hover:bg-amber-50/20 transition-colors"
                      >
                        <td className="py-2.5 px-4 font-medium text-gray-700">
                          {idx + 1}
                        </td>

                        {/* Property Thumbnail + Title + Location */}
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={item.propertyImage}
                              alt={item.propertyTitle}
                              className="w-11 h-8 rounded-md object-cover border border-gray-200 shrink-0"
                            />
                            <div className="leading-tight">
                              <p className="font-bold text-gray-900">
                                {item.propertyTitle}
                              </p>
                              <p className="text-[11px] text-gray-500 mt-0.5">
                                {item.propertyLocation}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* User Avatar + Name + Email */}
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold inline-flex items-center justify-center border border-blue-200 shrink-0">
                              {item.userName
                                .split(' ')
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join('')
                                .toUpperCase()}
                            </span>
                            <div className="leading-tight">
                              <p className="font-bold text-gray-900">
                                {item.userName}
                              </p>
                              <p className="text-[11px] text-gray-500 mt-0.5">
                                {item.userEmail}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {item.bookingDate}
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {item.checkInDate}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-gray-900 whitespace-nowrap">
                          {item.amountLabel}
                        </td>
                        <td className="py-2.5 px-3">
                          <BookingStatusBadge status={item.status} />
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setViewingBooking(item)}
                              aria-label={`View Booking #${idx + 1}`}
                              className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              aria-label={`Edit Booking #${idx + 1}`}
                              className="w-7 h-7 rounded-lg bg-blue-50/70 hover:bg-blue-100 text-blue-600 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeletingBooking(item)}
                              aria-label={`Delete Booking #${idx + 1}`}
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
                  {filteredBookings.length}
                </span>{' '}
                of <span className="font-bold text-gray-900">274</span> bookings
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
                  onClick={() => setCurrentPage(35)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center cursor-pointer ${
                    currentPage === 35
                      ? 'bg-[#F2A91E] text-white shadow-2xs'
                      : 'border border-gray-200 bg-white text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  35
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(35, p + 1))}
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

      {/* VIEW BOOKING MODAL */}
      {viewingBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <img
                  src={viewingBooking.propertyImage}
                  alt={viewingBooking.propertyTitle}
                  className="w-12 h-10 rounded-lg object-cover border border-gray-200"
                />
                <div>
                  <h3 className="text-base font-extrabold text-gray-950">
                    {viewingBooking.propertyTitle}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {viewingBooking.propertyLocation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewingBooking(null)}
                aria-label="Close Booking Details"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Booked By</span>
                <span className="font-bold text-gray-900">
                  {viewingBooking.userName} ({viewingBooking.userEmail})
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Booking Date</span>
                <span className="font-bold text-gray-900">
                  {viewingBooking.bookingDate}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Check-in Date</span>
                <span className="font-bold text-gray-900">
                  {viewingBooking.checkInDate}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Total Amount</span>
                <span className="font-extrabold text-[#E59A1C]">
                  {viewingBooking.amountLabel}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-gray-500 font-medium">Status</span>
                <BookingStatusBadge status={viewingBooking.status} />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = viewingBooking;
                  setViewingBooking(null);
                  openEditModal(target);
                }}
                className="rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-bold px-4 py-2 cursor-pointer"
              >
                Edit Booking
              </button>
              <button
                type="button"
                onClick={() => setViewingBooking(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT BOOKING MODAL */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                <h3 className="text-base font-extrabold text-gray-950">
                  Edit &amp; Update Booking
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingBooking(null)}
                aria-label="Close Edit Booking"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateBooking} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.propertyTitle}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        propertyTitle: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.propertyLocation}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        propertyLocation: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    User Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.userName}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        userName: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    User Email
                  </label>
                  <input
                    type="email"
                    required
                    value={editForm.userEmail}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        userEmail: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Booking Date
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.bookingDate}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        bookingDate: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Check-in Date
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.checkInDate}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        checkInDate: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Total Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={editForm.amountNumeric}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        amountNumeric: e.target.value,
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
                    <option value="Confirmed">Confirmed</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingBooking(null)}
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

      {/* DELETE BOOKING CONFIRMATION MODAL */}
      {deletingBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 text-red-600 mb-2">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-950">
                Delete Booking?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Are you sure you want to delete the booking for{' '}
              <span className="font-extrabold text-gray-950">
                {deletingBooking.propertyTitle}
              </span>{' '}
              by <span className="font-bold text-gray-900">{deletingBooking.userName}</span>?
            </p>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeletingBooking(null)}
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

export default AdminBookingsPage;