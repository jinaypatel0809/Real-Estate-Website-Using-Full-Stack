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
  UserCheck,
  UserX,
  UserPlus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/admin/dashboard' },
  { id: 'properties', label: 'Properties', icon: Building2, to: '/admin/properties' },
  {
    id: 'users',
    label: 'Users',
    icon: Users,
    to: '/admin/users',
    active: true,
  },
  { id: 'enquiries', label: 'Enquiries', icon: Mail, to: '/admin/enquiries' },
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

const userKpis = [
  {
    id: 'total',
    label: 'Total Users',
    iconBg: 'bg-blue-100 text-blue-600',
    tint: 'from-blue-50/75 to-white',
    icon: Users,
  },
  {
    id: 'active',
    label: 'Active Users',
    iconBg: 'bg-emerald-100 text-emerald-600',
    tint: 'from-emerald-50/75 to-white',
    icon: UserCheck,
  },
  {
    id: 'inactive',
    label: 'Inactive Users',
    iconBg: 'bg-amber-100 text-amber-600',
    tint: 'from-amber-50/75 to-white',
    icon: UserX,
  },
  {
    id: 'new',
    label: 'Joined This Month',
    iconBg: 'bg-purple-100 text-purple-600',
    tint: 'from-purple-50/75 to-white',
    icon: UserPlus,
  },
];

const normalizeUser = (user) => {
  const createdAt = new Date(user.createdAt);
  return {
    ...user,
    id: user._id,
    name: user.fullName,
    phone: user.phone || '',
    role: 'User',
    status: user.status || 'Active',
    joinedOn: createdAt.toLocaleDateString('en-IN'),
  };
};

const getRoleBadgeStyle = (role) => {
  if (role === 'Agent') {
    return 'bg-purple-50 text-purple-600 border-purple-200/80';
  }
  return 'bg-blue-50 text-blue-600 border-blue-200/80';
};

const getStatusBadgeStyle = (status) => {
  if (status === 'Inactive') {
    return 'bg-red-50 text-red-500 border-red-200/80';
  }
  return 'bg-emerald-50 text-emerald-600 border-emerald-200/80';
};

const AdminUsersPage = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [apiError, setApiError] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [headerSearch, setHeaderSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Users');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [dateRangeFilter, setDateRangeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [filterReferenceDate, setFilterReferenceDate] = useState(() => Date.now());
  const appliedAt = filterReferenceDate;

  const [viewingUser, setViewingUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Active',
  });
  const [deletingUser, setDeletingUser] = useState(null);
  const itemsPerPage = 10;

  useEffect(() => {
    let cancelled = false;
    const loadUsers = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/users`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load users.');
        if (!Array.isArray(data.users)) {
          throw new Error('The server returned an invalid users list.');
        }
        if (!cancelled) setUsers(data.users.map(normalizeUser));
      } catch (error) {
        if (!cancelled) setApiError(error.message || 'Unable to load users.');
      } finally {
        if (!cancelled) setLoadingUsers(false);
      }
    };

    loadUsers();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const combinedQuery = `${headerSearch} ${tableSearch}`.trim().toLowerCase();

    return users.filter((user) => {
      const matchesQuery =
        !combinedQuery ||
        user.name.toLowerCase().includes(combinedQuery) ||
        user.email.toLowerCase().includes(combinedQuery) ||
        user.phone.toLowerCase().includes(combinedQuery);

      const matchesRole =
        roleFilter === 'All Users' || user.role === roleFilter;

      const matchesStatus =
        statusFilter === 'All Status' || user.status === statusFilter;

      const ageInDays =
        (appliedAt - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      const matchesDate =
        dateRangeFilter === 'all' ||
        (dateRangeFilter === 'last-7' && ageInDays >= 0 && ageInDays <= 7) ||
        (dateRangeFilter === 'last-14' && ageInDays >= 0 && ageInDays <= 14);

      return matchesQuery && matchesRole && matchesStatus && matchesDate;
    });
  }, [users, headerSearch, tableSearch, roleFilter, statusFilter, dateRangeFilter, appliedAt]);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage));
  const joinedThisMonth = users.filter((user) => {
    const joined = new Date(user.createdAt);
    const now = new Date(appliedAt);
    return (
      joined.getFullYear() === now.getFullYear() &&
      joined.getMonth() === now.getMonth()
    );
  }).length;
  const userCounts = {
    total: users.length,
    active: users.filter((user) => user.status === 'Active').length,
    inactive: users.filter((user) => user.status === 'Inactive').length,
    new: joinedThisMonth,
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      status: user.status,
    });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/users/${editingUser.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
          body: JSON.stringify({
            fullName: editForm.name.trim(),
            email: editForm.email.trim(),
            phone: editForm.phone.trim(),
            status: editForm.status,
          }),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update user.');
      const updatedUser = normalizeUser(data.user);
      setUsers((prev) =>
        prev.map((item) => (item.id === editingUser.id ? updatedUser : item))
      );
      setViewingUser((prev) => (prev?.id === updatedUser.id ? updatedUser : prev));
      setApiError('');
      setEditingUser(null);
    } catch (error) {
      setApiError(error.message || 'Unable to update user.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) return;
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/users/${deletingUser.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete user.');
      setUsers((prev) => prev.filter((item) => item.id !== deletingUser.id));
      setApiError('');
      setDeletingUser(null);
    } catch (error) {
      setApiError(error.message || 'Unable to delete user.');
    }
  };

  const handleExportCsv = () => {
    const headers = ['#', 'Name', 'Email', 'Phone', 'Role', 'Status', 'Joined On'];
    const rows = filteredUsers.map((u, idx) => [
      idx + 1,
      `"${u.name}"`,
      `"${u.email}"`,
      `"${u.phone}"`,
      `"${u.role}"`,
      `"${u.status}"`,
      `"${u.joinedOn}"`,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'realestate-users.csv');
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

      {/* Main Users Management Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={headerSearch}
              onChange={(e) => setHeaderSearch(e.target.value)}
              placeholder="Search users by name, email..."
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
          {loadingUsers && (
            <p className="text-sm text-gray-600">Loading registered users...</p>
          )}
          {/* Hero Banner */}
          <section className="relative rounded-2xl overflow-hidden bg-[#141923] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80"
              alt="Users Management Banner"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0e121a]/95 via-[#111622]/75 to-[#111622]/35" />

            <div className="relative z-10">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Users <span className="text-[#E3B35C]">Management</span>
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                View and manage all registered users on your platform.
              </p>
              <span className="mt-2.5 block w-20 h-[2.5px] rounded-full bg-[#E3B35C]" />
            </div>
          </section>

          {/* 4 KPI Cards Row */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {userKpis.map((card) => {
              const IconComp = card.icon;
              const value = userCounts[card.id] || 0;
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
                          {value.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </section>

          {/* Filter & Action Toolbar */}
          <section className="bg-white rounded-2xl border border-gray-200/80 p-3 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Role Filter */}
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                <option value="All Users">All Users</option>
                <option value="User">User</option>
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                <option value="All Status">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              {/* Date Range Filter */}
              <div className="relative inline-flex items-center">
                <Calendar className="w-3.5 h-3.5 text-gray-700 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Select Date Range"
                  value={dateRangeFilter}
                  onChange={(e) => {
                    setDateRangeFilter(e.target.value);
                    setFilterReferenceDate(Date.now());
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-gray-200 bg-white pl-8 pr-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  <option value="all">Select Date Range</option>
                  <option value="last-7">Last 7 Days</option>
                  <option value="last-14">Last 14 Days</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search Users */}
              <div className="relative min-w-[200px] flex-1 sm:flex-initial">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Search users..."
                  className="w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#E3B35C] focus:outline-none"
                />
              </div>

              {/* Export Button */}
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-4 py-2 shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
            </div>
          </section>

          {/* Users Table Card */}
          <section className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8F9FA] border-b border-gray-200/80 text-[11px] font-bold text-gray-700">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-3 w-16">Avatar</th>
                    <th className="py-3 px-3">Name</th>
                    <th className="py-3 px-3">Email</th>
                    <th className="py-3 px-3">Phone</th>
                    <th className="py-3 px-3">Role</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Joined On</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={9}
                        className="py-8 px-4 text-center text-gray-500 font-semibold"
                      >
                        {loadingUsers ? 'Loading users...' : 'No users match your current filter.'}
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((user, index) => (
                      <tr
                        key={user.id}
                        className="hover:bg-amber-50/20 transition-colors"
                      >
                        <td className="py-2.5 px-4 font-medium text-gray-700">
                          {(currentPage - 1) * itemsPerPage + index + 1}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold inline-flex items-center justify-center border border-blue-200">
                            {user.name
                              .split(' ')
                              .map((part) => part[0])
                              .slice(0, 2)
                              .join('')
                              .toUpperCase()}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-bold text-gray-900 whitespace-nowrap">
                          {user.name}
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {user.email}
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {user.phone}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span
                            className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${getRoleBadgeStyle(
                              user.role
                            )}`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span
                            className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeStyle(
                              user.status
                            )}`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 whitespace-nowrap">
                          {user.joinedOn}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setViewingUser(user)}
                              aria-label={`View ${user.name}`}
                              className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => openEditModal(user)}
                              aria-label={`Edit ${user.name}`}
                              className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeletingUser(user)}
                              aria-label={`Delete ${user.name}`}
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
                Showing{' '}
                <span className="font-bold text-gray-900">
                  {filteredUsers.length ? (currentPage - 1) * itemsPerPage + 1 : 0}
                </span>{' '}
                to{' '}
                <span className="font-bold text-gray-900">
                  {Math.min(currentPage * itemsPerPage, filteredUsers.length)}
                </span>{' '}
                of <span className="font-bold text-gray-900">{filteredUsers.length}</span> users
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

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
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

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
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

      {/* VIEW USER MODAL */}
      {viewingUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-blue-100 text-blue-800 font-bold inline-flex items-center justify-center border border-blue-200 shrink-0">
                  {viewingUser.name
                    .split(' ')
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-gray-950">
                    {viewingUser.name}
                  </h3>
                  <p className="text-xs text-gray-500">{viewingUser.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewingUser(null)}
                aria-label="Close User Details"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Phone</span>
                <span className="font-bold text-gray-900">{viewingUser.phone}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Role</span>
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${getRoleBadgeStyle(
                    viewingUser.role
                  )}`}
                >
                  {viewingUser.role}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-gray-50">
                <span className="text-gray-500 font-medium">Status</span>
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeStyle(
                    viewingUser.status
                  )}`}
                >
                  {viewingUser.status}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-gray-500 font-medium">Joined On</span>
                <span className="font-bold text-gray-900">
                  {viewingUser.joinedOn}
                </span>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = viewingUser;
                  setViewingUser(null);
                  openEditModal(target);
                }}
                className="rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-bold px-4 py-2 cursor-pointer"
              >
                Edit User
              </button>
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT USER MODAL */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                <h3 className="text-base font-extrabold text-gray-950">
                  Edit User Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                aria-label="Close Edit User"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateUser} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Full Name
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

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Email Address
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
                  Phone Number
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
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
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

      {/* DELETE USER CONFIRMATION MODAL */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 text-red-600 mb-2">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-950">
                Delete User?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Are you sure you want to remove{' '}
              <span className="font-extrabold text-gray-950">
                {deletingUser.name}
              </span>{' '}
              ({deletingUser.email})?
            </p>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeletingUser(null)}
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

export default AdminUsersPage;