import React, { useState, useMemo, useRef, useEffect } from 'react';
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
  Palette,
  CreditCard,
  TrendingUp,
  ShieldCheck,
  Database,
  Info,
  CalendarCheck,
  Upload,
  Phone,
  MapPin,
  Sun,
  Moon,
  Monitor,
  CheckCircle2,
} from 'lucide-react';

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/admin/dashboard' },
  { id: 'properties', label: 'Properties', icon: Building2, to: '/admin/properties' },
  { id: 'users', label: 'Users', icon: Users, to: '/admin/users' },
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
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    to: '/admin/settings',
    active: true,
  },
];

const settingsNavItems = [
  { id: 'general', label: 'General Settings', icon: Settings },
  { id: 'appearance', label: 'Website Appearance', icon: Palette },
  { id: 'email', label: 'Email Settings', icon: Mail },
  { id: 'notifications', label: 'Notification Settings', icon: Bell },
  { id: 'payment', label: 'Payment Settings', icon: CreditCard },
  { id: 'seo', label: 'SEO Settings', icon: TrendingUp },
  { id: 'security', label: 'Security Settings', icon: ShieldCheck },
  { id: 'backup', label: 'Backup & Restore', icon: Database },
  { id: 'system', label: 'System Info', icon: Info },
];

const primaryColorSwatches = [
  { id: 'gold', hex: '#F2A91E', label: 'Gold' },
  { id: 'blue', hex: '#2563EB', label: 'Blue' },
  { id: 'purple', hex: '#7C3AED', label: 'Purple' },
  { id: 'green', hex: '#16A34A', label: 'Green' },
  { id: 'pink', hex: '#EC4899', label: 'Pink' },
];

const getStoredAdminEmail = () => {
  try {
    return JSON.parse(localStorage.getItem('currentAdmin') || '{}').email || '';
  } catch {
    return '';
  }
};

const AdminSettingsPage = () => {
  const navigate = useNavigate();
  const logoInputRef = useRef(null);

  const [headerSearch, setHeaderSearch] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [savedNotice, setSavedNotice] = useState('');
  const [noticeIsError, setNoticeIsError] = useState(false);
  const [isSavingEmail, setIsSavingEmail] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [accountCurrentPassword, setAccountCurrentPassword] = useState('');
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [originalAdminEmail, setOriginalAdminEmail] = useState('');

  // General Settings State
  const [generalForm, setGeneralForm] = useState({
    siteName: 'RealEstate',
    tagline: 'Build a Better Future with RealEstate',
    adminEmail: getStoredAdminEmail(),
    contactNumber: '+91 98765 43210',
    address: 'Ahmedabad, Gujarat, India',
    logoUrl: '',
  });

  // Notification Settings State
  const [notifications, setNotifications] = useState({
    newEnquiry: true,
    booking: true,
    sellRequest: true,
    message: true,
    emailDigest: false,
  });

  // Website Appearance State
  const [themeMode, setThemeMode] = useState(() => {
    const storedMode = localStorage.getItem('adminThemeMode');
    return ['light', 'dark', 'auto'].includes(storedMode) ? storedMode : 'light';
  });
  const [primaryColor, setPrimaryColor] = useState(() => {
    const storedColor = localStorage.getItem('adminPrimaryColor');
    return primaryColorSwatches.some((swatch) => swatch.hex === storedColor)
      ? storedColor
      : '#F2A91E';
  });

  // Extra Tab States (Email, Payment, SEO, Security, Backup)
  const [emailConfig, setEmailConfig] = useState({
    smtpHost: 'smtp.realestate.com',
    smtpPort: '587',
    senderName: 'RealEstate Support',
  });

  const [paymentConfig, setPaymentConfig] = useState({
    gateway: 'Razorpay',
    currency: 'INR (₹)',
    upiEnabled: true,
  });

  const [seoConfig, setSeoConfig] = useState({
    metaTitle: 'RealEstate — Buy, Sell & Book Properties in India',
    metaKeywords: 'real estate, villas, apartments, ahmedabad, gujarat',
  });

  const [securityConfig, setSecurityConfig] = useState({
    twoFactorAuth: true,
    sessionTimeoutMins: '60',
  });

  const visibleNavItems = useMemo(() => {
    const q = headerSearch.trim().toLowerCase();
    if (!q) return settingsNavItems;
    const matched = settingsNavItems.filter((item) =>
      item.label.toLowerCase().includes(q)
    );
    return matched.length > 0 ? matched : settingsNavItems;
  }, [headerSearch]);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    fetch(`${API_BASE_URL}/api/admin/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load admin account.');
        setGeneralForm((previous) => ({ ...previous, adminEmail: data.admin.email }));
        setOriginalAdminEmail(data.admin.email);
        localStorage.setItem('currentAdmin', JSON.stringify(data.admin));
      })
      .catch((error) => {
        setNoticeIsError(true);
        setSavedNotice(error.message);
      });
  }, []);

  const showSavedMessage = (text, isError = false) => {
    setSavedNotice(text);
    setNoticeIsError(isError);
    setTimeout(() => {
      setSavedNotice((prev) => (prev === text ? '' : prev));
    }, 3000);
  };

  const persistAccountUpdate = (data) => {
    localStorage.setItem('adminToken', data.token);
    localStorage.setItem('currentAdmin', JSON.stringify(data.admin));
    setGeneralForm((previous) => ({ ...previous, adminEmail: data.admin.email }));
    setOriginalAdminEmail(data.admin.email);
    window.dispatchEvent(new Event('admin-preferences-change'));
  };

  const handleSaveGeneral = async (e) => {
    e.preventDefault();
    if (generalForm.adminEmail.trim().toLowerCase() === originalAdminEmail) {
      showSavedMessage('No admin email changes to save.');
      return;
    }

    setIsSavingEmail(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/account`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
        },
        body: JSON.stringify({
          email: generalForm.adminEmail,
          currentPassword: accountCurrentPassword,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update admin email.');
      persistAccountUpdate(data);
      setAccountCurrentPassword('');
      showSavedMessage('Admin email updated successfully.');
    } catch (error) {
      showSavedMessage(error.message, true);
    } finally {
      setIsSavingEmail(false);
    }
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showSavedMessage('New password and confirmation do not match.', true);
      return;
    }

    setIsSavingPassword(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/account`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update password.');
      persistAccountUpdate(data);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showSavedMessage('Admin password updated successfully.');
    } catch (error) {
      showSavedMessage(error.message, true);
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleLogoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setGeneralForm((prev) => ({ ...prev, logoUrl: previewUrl }));
    showSavedMessage(`Logo "${file.name}" selected.`);
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      return next;
    });
    showSavedMessage('Notification preferences updated.');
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

      {/* Main Settings Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={headerSearch}
              onChange={(e) => setHeaderSearch(e.target.value)}
              placeholder="Search settings..."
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
          {/* Hero Banner */}
          <section className="relative rounded-2xl overflow-hidden bg-[#141923] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80"
              alt="Settings Management Banner"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0e121a]/95 via-[#111622]/75 to-[#111622]/35" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
                  <Settings className="w-7 h-7 text-white/90" />
                  <span>
                    Set<span className="text-[#E3B35C]">tings</span>
                  </span>
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-white/80">
                  Manage your website settings and preferences.
                </p>
                <span className="mt-2.5 block w-20 h-[2.5px] rounded-full bg-[#E3B35C]" />
              </div>

              {savedNotice && (
                <div className={`inline-flex items-center gap-2 rounded-xl text-white text-xs font-bold px-3.5 py-2 shadow-sm self-start sm:self-auto ${
                  noticeIsError ? 'bg-red-500/95' : 'bg-emerald-500/95'
                }`}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{savedNotice}</span>
                </div>
              )}
            </div>
          </section>

          {/* Settings Two-Column Workspace */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Left Settings Category Menu */}
            <aside className="xl:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-2.5 shadow-2xs space-y-1">
              {visibleNavItems.map((nav) => {
                const IconComp = nav.icon;
                const isActive = activeTab === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => setActiveTab(nav.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#FFF3D6] text-gray-950 font-extrabold shadow-2xs'
                        : 'text-gray-700 hover:bg-gray-50 font-semibold'
                    }`}
                  >
                    <IconComp
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-gray-950' : 'text-gray-600'
                      }`}
                    />
                    <span className="truncate">{nav.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Right Settings Cards Grid */}
            <div className="xl:col-span-9 space-y-5">
              {/* Top Row: General Settings + Notification Settings */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* General Settings Card */}
                <section className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs">
                  <form onSubmit={handleSaveGeneral}>
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-gray-100">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Settings className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="text-base font-extrabold text-gray-950">
                            General Settings
                          </h2>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Update basic information about your platform.
                          </p>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSavingEmail}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#F2A91E] bg-[#FFFDF8] hover:bg-[#FFF6E0] text-[#D69212] text-xs font-extrabold px-3.5 py-2 transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>{isSavingEmail ? 'Saving...' : 'Save Changes'}</span>
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                      {/* Left Form Fields */}
                      <div className="sm:col-span-7 space-y-3">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-800 mb-1">
                            Site Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={generalForm.siteName}
                            onChange={(e) =>
                              setGeneralForm((prev) => ({
                                ...prev,
                                siteName: e.target.value,
                              }))
                            }
                            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs font-medium text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-800 mb-1">
                            Tagline <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={generalForm.tagline}
                            onChange={(e) =>
                              setGeneralForm((prev) => ({
                                ...prev,
                                tagline: e.target.value,
                              }))
                            }
                            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs font-medium text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-800 mb-1">
                            Admin Email <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="w-3.5 h-3.5 text-purple-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="email"
                              required
                              value={generalForm.adminEmail}
                              onChange={(e) =>
                                setGeneralForm((prev) => ({
                                  ...prev,
                                  adminEmail: e.target.value,
                                }))
                              }
                              className="w-full rounded-xl border border-gray-200 pl-8 pr-3 py-2 text-xs font-medium text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                            />
                          </div>
                          <label className="block text-[11px] font-bold text-gray-800 mt-3 mb-1">
                            Current Password <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="password"
                            autoComplete="current-password"
                            value={accountCurrentPassword}
                            onChange={(e) => setAccountCurrentPassword(e.target.value)}
                            required={generalForm.adminEmail.trim().toLowerCase() !== originalAdminEmail}
                            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs font-medium text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                            placeholder="Confirm your identity to change email"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-800 mb-1">
                            Contact Number{' '}
                            <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="w-3.5 h-3.5 text-gray-800 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              required
                              value={generalForm.contactNumber}
                              onChange={(e) =>
                                setGeneralForm((prev) => ({
                                  ...prev,
                                  contactNumber: e.target.value,
                                }))
                              }
                              className="w-full rounded-xl border border-gray-200 pl-8 pr-3 py-2 text-xs font-medium text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-800 mb-1">
                            Address <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <MapPin className="w-3.5 h-3.5 text-red-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              required
                              value={generalForm.address}
                              onChange={(e) =>
                                setGeneralForm((prev) => ({
                                  ...prev,
                                  address: e.target.value,
                                }))
                              }
                              className="w-full rounded-xl border border-gray-200 pl-8 pr-3 py-2 text-xs font-medium text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Brand Logo Preview & Upload */}
                      <div className="sm:col-span-5 flex flex-col items-center justify-between rounded-2xl bg-[#F9FAFB] border border-gray-200/70 p-4 text-center">
                        <div className="py-3 flex flex-col items-center justify-center min-h-[130px]">
                          {generalForm.logoUrl ? (
                            <img
                              src={generalForm.logoUrl}
                              alt="Uploaded Brand Logo"
                              className="max-h-20 object-contain"
                            />
                          ) : (
                            <>
                              <div className="w-12 h-12 rounded-xl border-2 border-[#F2A91E] flex items-center justify-center text-[#F2A91E]">
                                <Home className="w-6 h-6" />
                              </div>
                              <p className="mt-2 text-lg font-extrabold text-gray-950 tracking-tight">
                                {generalForm.siteName || 'RealEstate'}
                              </p>
                            </>
                          )}
                        </div>

                        <input
                          ref={logoInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleLogoFileChange}
                          className="hidden"
                        />

                        <button
                          type="button"
                          onClick={() => logoInputRef.current?.click()}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-900 text-xs font-bold py-2 px-3 shadow-2xs transition-colors cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Logo</span>
                        </button>

                        <p className="mt-2 text-[10px] text-gray-500">
                          Recommended: 200x80px
                        </p>
                      </div>
                    </div>
                  </form>
                </section>

                {/* Notification Settings Card */}
                <section className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs">
                  <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-gray-950">
                        Notification Settings
                      </h2>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Manage notification preferences.
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 divide-y divide-gray-100 text-xs">
                    {[
                      {
                        key: 'newEnquiry',
                        label: 'New Enquiry Notifications',
                        icon: Mail,
                        iconClass: 'text-gray-800',
                      },
                      {
                        key: 'booking',
                        label: 'Booking Notifications',
                        icon: Calendar,
                        iconClass: 'text-gray-800',
                      },
                      {
                        key: 'sellRequest',
                        label: 'Sell Request Notifications',
                        icon: Tag,
                        iconClass: 'text-gray-800',
                      },
                      {
                        key: 'message',
                        label: 'Message Notifications',
                        icon: MessageSquare,
                        iconClass: 'text-gray-800',
                      },
                      {
                        key: 'emailDigest',
                        label: 'Email Digest (Daily Report)',
                        icon: Bell,
                        iconClass: 'text-gray-800',
                      },
                    ].map((row) => {
                      const RowIcon = row.icon;
                      const enabled = notifications[row.key];
                      return (
                        <div
                          key={row.key}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <span className="flex items-center gap-2.5 font-semibold text-gray-800">
                            <RowIcon
                              className={`w-4 h-4 shrink-0 ${row.iconClass}`}
                            />
                            <span>{row.label}</span>
                          </span>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={enabled}
                            aria-label={row.label}
                            onClick={() => toggleNotification(row.key)}
                            className={`relative w-10 h-5.5 rounded-full transition-colors cursor-pointer shrink-0 ${
                              enabled ? 'bg-[#5B3DF5]' : 'bg-gray-200'
                            }`}
                          >
                            <span
                              className={`top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-2xs transition-transform ${
                                enabled ? 'translate-x-4.5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Bottom Row: Website Appearance + System Information */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Website Appearance Card */}
                <section className="lg:col-span-6 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-3 pb-3.5 border-b border-gray-100">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Palette className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-base font-extrabold text-gray-950">
                          Website Appearance
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Customize your dashboard look.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div className="sm:col-span-7 space-y-3.5">
                        <div>
                          <p className="text-[11px] font-bold text-gray-800 mb-1.5">
                            Theme Mode
                          </p>
                          <div className="inline-flex items-center gap-1.5">
                            {[
                              { id: 'light', label: 'Light', icon: Sun },
                              { id: 'dark', label: 'Dark', icon: Moon },
                              { id: 'auto', label: 'Auto', icon: Monitor },
                            ].map((mode) => {
                              const ModeIcon = mode.icon;
                              const active = themeMode === mode.id;
                              return (
                                <button
                                  key={mode.id}
                                  type="button"
                                  onClick={() => {
                                    setThemeMode(mode.id);
                                    localStorage.setItem('adminThemeMode', mode.id);
                                    window.dispatchEvent(new Event('admin-preferences-change'));
                                    showSavedMessage(
                                      `Theme mode set to ${mode.label}.`
                                    );
                                  }}
                                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold border transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                                  }`}
                                >
                                  <ModeIcon className="w-3 h-3" />
                                  <span>{mode.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="text-[11px] font-bold text-gray-800 mb-1.5">
                            Primary Color
                          </p>
                          <div className="flex items-center gap-2.5">
                            {primaryColorSwatches.map((swatch) => {
                              const selected = primaryColor === swatch.hex;
                              return (
                                <button
                                  key={swatch.id}
                                  type="button"
                                  aria-label={`Select ${swatch.label} Color`}
                                  onClick={() => {
                                    setPrimaryColor(swatch.hex);
                                    localStorage.setItem('adminPrimaryColor', swatch.hex);
                                    window.dispatchEvent(new Event('admin-preferences-change'));
                                    showSavedMessage(
                                      `Primary accent changed to ${swatch.label}.`
                                    );
                                  }}
                                  style={{ backgroundColor: swatch.hex }}
                                  className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                                    selected
                                      ? 'ring-2 ring-offset-2 ring-amber-500 scale-110'
                                      : 'hover:scale-105'
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-5">
                        <div className="h-28 w-full rounded-xl overflow-hidden border border-gray-200/80 bg-gray-100">
                          <img
                            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
                            alt="Appearance Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* System Information Card */}
                <section className="lg:col-span-6 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-3 pb-3.5 border-b border-gray-100">
                      <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Info className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-base font-extrabold text-gray-950">
                          System Information
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Your platform details.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div className="sm:col-span-7 divide-y divide-gray-100 text-xs">
                        <div className="py-2 flex items-center justify-between gap-2">
                          <span className="text-gray-500 font-medium">
                            Version
                          </span>
                          <span className="font-bold text-gray-900">v1.0.0</span>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-2">
                          <span className="text-gray-500 font-medium">
                            Last Updated
                          </span>
                          <span className="font-bold text-gray-900">
                            28 Nov 2026, 08:45 PM
                          </span>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-2">
                          <span className="text-gray-500 font-medium">
                            Server Status
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span>Online</span>
                          </span>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-2">
                          <span className="text-gray-500 font-medium">
                            Database
                          </span>
                          <span className="font-bold text-gray-900">
                            Connected
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-5 rounded-2xl bg-emerald-50/75 border border-emerald-200/70 p-4 text-center flex flex-col items-center justify-center">
                        <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-2">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <p className="text-xs font-extrabold text-emerald-900">
                          All Systems Operational
                        </p>
                        <p className="mt-1 text-[11px] text-emerald-800/80 leading-snug">
                          Your platform is running smoothly.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Contextual Panel for Non-General Sub-Tabs */}
              {activeTab !== 'general' && (
                <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <h3 className="text-sm font-extrabold text-gray-950 capitalize">
                      {activeTab} Configuration
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        showSavedMessage(
                          `${activeTab.toUpperCase()} configuration saved.`
                        )
                      }
                      className="rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-4 py-1.5 cursor-pointer"
                    >
                      Save {activeTab}
                    </button>
                  </div>

                  {activeTab === 'email' && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          SMTP Host
                        </label>
                        <input
                          type="text"
                          value={emailConfig.smtpHost}
                          onChange={(e) =>
                            setEmailConfig((p) => ({
                              ...p,
                              smtpHost: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          SMTP Port
                        </label>
                        <input
                          type="text"
                          value={emailConfig.smtpPort}
                          onChange={(e) =>
                            setEmailConfig((p) => ({
                              ...p,
                              smtpPort: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          Sender Name
                        </label>
                        <input
                          type="text"
                          value={emailConfig.senderName}
                          onChange={(e) =>
                            setEmailConfig((p) => ({
                              ...p,
                              senderName: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === 'payment' && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          Payment Gateway
                        </label>
                        <input
                          type="text"
                          value={paymentConfig.gateway}
                          onChange={(e) =>
                            setPaymentConfig((p) => ({
                              ...p,
                              gateway: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          Default Currency
                        </label>
                        <input
                          type="text"
                          value={paymentConfig.currency}
                          onChange={(e) =>
                            setPaymentConfig((p) => ({
                              ...p,
                              currency: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === 'seo' && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          Meta Title
                        </label>
                        <input
                          type="text"
                          value={seoConfig.metaTitle}
                          onChange={(e) =>
                            setSeoConfig((p) => ({
                              ...p,
                              metaTitle: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-800 mb-1">
                          Meta Keywords
                        </label>
                        <input
                          type="text"
                          value={seoConfig.metaKeywords}
                          onChange={(e) =>
                            setSeoConfig((p) => ({
                              ...p,
                              metaKeywords: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-gray-900"
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === 'security' && (
                    <div className="mt-4 space-y-5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="font-bold text-gray-900">
                            Two-Factor Authentication (2FA)
                          </p>
                          <p className="text-gray-500">
                            Require OTP verification for admin sign-ins.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSecurityConfig((p) => ({
                              ...p,
                              twoFactorAuth: !p.twoFactorAuth,
                            }))
                          }
                          className={`rounded-xl px-3.5 py-1.5 font-bold cursor-pointer ${
                            securityConfig.twoFactorAuth
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {securityConfig.twoFactorAuth ? 'Enabled' : 'Disabled'}
                        </button>
                      </div>

                      <form onSubmit={handleSavePassword} className="border-t border-gray-100 pt-4">
                        <h4 className="font-extrabold text-gray-900 mb-3">
                          Change Admin Password
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <label className="font-bold text-gray-800">
                            Current Password
                            <input
                              type="password"
                              autoComplete="current-password"
                              required
                              value={passwordForm.currentPassword}
                              onChange={(e) =>
                                setPasswordForm((previous) => ({
                                  ...previous,
                                  currentPassword: e.target.value,
                                }))
                              }
                              className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 font-medium"
                            />
                          </label>
                          <label className="font-bold text-gray-800">
                            New Password
                            <input
                              type="password"
                              autoComplete="new-password"
                              minLength={6}
                              required
                              value={passwordForm.newPassword}
                              onChange={(e) =>
                                setPasswordForm((previous) => ({
                                  ...previous,
                                  newPassword: e.target.value,
                                }))
                              }
                              className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 font-medium"
                            />
                          </label>
                          <label className="font-bold text-gray-800">
                            Confirm New Password
                            <input
                              type="password"
                              autoComplete="new-password"
                              minLength={6}
                              required
                              value={passwordForm.confirmPassword}
                              onChange={(e) =>
                                setPasswordForm((previous) => ({
                                  ...previous,
                                  confirmPassword: e.target.value,
                                }))
                              }
                              className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 font-medium"
                            />
                          </label>
                        </div>
                        <button
                          type="submit"
                          disabled={isSavingPassword}
                          className="mt-3 rounded-xl bg-[#F2A91E] px-4 py-2 font-extrabold text-white cursor-pointer disabled:opacity-60"
                        >
                          {isSavingPassword ? 'Updating...' : 'Update Password'}
                        </button>
                      </form>
                    </div>
                  )}

                  {(activeTab === 'appearance' ||
                    activeTab === 'notifications' ||
                    activeTab === 'backup' ||
                    activeTab === 'system') && (
                    <p className="mt-3 text-xs text-gray-600">
                      Active section: <span className="font-bold text-gray-900">{activeTab}</span>. All preferences above sync immediately with your admin workspace.
                    </p>
                  )}
                </section>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminSettingsPage;