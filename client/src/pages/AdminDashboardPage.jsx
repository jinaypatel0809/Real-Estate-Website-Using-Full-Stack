import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  TrendingUp,
  UserPlus,
  Heart,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { resolvePropertyImage } from '../hooks/useProperties';
import { API_BASE_URL } from '../config/api';

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/admin/dashboard', active: true },
  { id: 'properties', label: 'Properties', icon: Building2, to: '/admin/properties' },
  { id: 'users', label: 'Users', icon: Users, to: '/admin/users' },
  { id: 'enquiries', label: 'Enquiries', icon: Mail, to: '/admin/enquiries' },
  { id: 'bookings', label: 'Bookings', icon: Calendar, to: '/admin/bookings' },
  { id: 'sell-requests', label: 'Sell Requests', icon: Tag, to: '/admin/sell-requests' },
  { id: 'messages', label: 'Messages', icon: MessageSquare, to: '/contact' },
  { id: 'settings', label: 'Settings', icon: Settings, to: '/admin/settings' },
];

const kpiCards = [
  {
    id: 'properties',
    label: 'Total Properties',
    iconBg: 'bg-blue-100 text-blue-600',
    tint: 'from-blue-50/70 to-white',
    icon: Home,
  },
  {
    id: 'users',
    label: 'Total Users',
    iconBg: 'bg-emerald-100 text-emerald-600',
    tint: 'from-emerald-50/70 to-white',
    icon: Users,
  },
  {
    id: 'enquiries',
    label: 'Total Enquiries',
    iconBg: 'bg-amber-100 text-amber-600',
    tint: 'from-amber-50/70 to-white',
    icon: Mail,
  },
  {
    id: 'bookings',
    label: 'Total Bookings',
    iconBg: 'bg-purple-100 text-purple-600',
    tint: 'from-purple-50/70 to-white',
    icon: Calendar,
  },
];

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [range, setRange] = useState('6m');
  const [likedIds, setLikedIds] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    stats: {},
    recentProperties: [],
    recentEnquiries: [],
    propertiesByType: [],
    monthlyOverview: [],
  });
  const [dashboardError, setDashboardError] = useState('');
  const [loadingDashboard, setLoadingDashboard] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const loadDashboard = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/dashboard`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load dashboard data.');
        if (!cancelled) {
          setDashboardData(data);
          setDashboardError('');
        }
      } catch (error) {
        if (!cancelled) setDashboardError(error.message || 'Unable to load dashboard data.');
      } finally {
        if (!cancelled) setLoadingDashboard(false);
      }
    };

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chartMonths = dashboardData.monthlyOverview.length
    ? dashboardData.monthlyOverview
    : [
        { label: '', buy: 0, sell: 0, enquiries: 0, bookings: 0 },
        { label: '', buy: 0, sell: 0, enquiries: 0, bookings: 0 },
        { label: '', buy: 0, sell: 0, enquiries: 0, bookings: 0 },
      ];
  const chartData = range === '3m' ? chartMonths.slice(-3) : chartMonths;
  const chartMaxValue = Math.max(
    1,
    ...chartData.flatMap((month) => [
      month.buy,
      month.sell,
      month.enquiries,
      month.bookings,
    ])
  );
  const chartStep = Math.max(1, Math.ceil(chartMaxValue / 4));
  const chartMax = chartStep * 4;
  const chartTicks = [chartMax, chartStep * 3, chartStep * 2, chartStep, 0];

  const { buyPath, sellPath, rentPath, rentAreaPath, xCoords, yFromValue } =
    useMemo(() => {
      const left = 44;
      const right = 540;
      const top = 14;
      const bottom = 152;
      const maxVal = chartMax;

      const count = chartData.length;
      const stepX = count > 1 ? (right - left) / (count - 1) : 0;

      const xs = chartData.map((_, idx) => left + idx * stepX);
      const getY = (val) =>
        bottom - (Math.max(0, Math.min(maxVal, val)) / maxVal) * (bottom - top);

      const toLine = (arr) =>
        arr
          .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xs[i].toFixed(1)} ${getY(v).toFixed(1)}`)
          .join(' ');

      const enquiriesLine = toLine(chartData.map((month) => month.enquiries));
      const area = `${enquiriesLine} L ${xs[xs.length - 1].toFixed(1)} ${bottom} L ${xs[0].toFixed(
        1
      )} ${bottom} Z`;

      return {
        buyPath: toLine(chartData.map((month) => month.buy)),
        sellPath: toLine(chartData.map((month) => month.sell)),
        rentPath: enquiriesLine,
        rentAreaPath: area,
        xCoords: xs,
        yFromValue: getY,
      };
    }, [chartData, chartMax]);

  const propertyTypeBreakdown = useMemo(() => {
    const total = dashboardData.stats.totalProperties || 0;
    const colors = ['#2563eb', '#10b981', '#f59e0b', '#7c3aed'];
    return dashboardData.propertiesByType.map((item, index) => ({
      label: item._id || 'Other',
      count: item.count,
      percent: total ? `${Math.round((item.count / total) * 100)}%` : '0%',
      color: colors[index % colors.length],
    }));
  }, [dashboardData]);
  const propertyTypesGradient = useMemo(() => {
    const segments = propertyTypeBreakdown.reduce((result, item, index) => {
      const start = propertyTypeBreakdown
        .slice(0, index)
        .reduce((sum, previous) => sum + (Number.parseFloat(previous.percent) || 0), 0);
      const end = start + (Number.parseFloat(item.percent) || 0);
      return [...result, `${item.color} ${start}% ${end}%`];
    }, []);
    return `conic-gradient(${segments.length ? segments.join(', ') : '#e5e7eb 0% 100%'})`;
  }, [propertyTypeBreakdown]);

  const recentPropertiesData = useMemo(
    () =>
      dashboardData.recentProperties.map((property) => ({
        id: property._id,
        title: property.title,
        location: property.location,
        price:
          property.priceLabel ||
          `₹ ${Number(property.priceNumeric || 0).toLocaleString('en-IN')}`,
        badge: property.listingPurpose === 'Sell' ? 'For Sale' : 'Buy',
        badgeStyle:
          property.listingPurpose === 'Sell'
            ? 'bg-[#22c55e] text-white'
            : 'bg-[#3b82f6] text-white',
        image: resolvePropertyImage(property.image),
      })),
    [dashboardData.recentProperties]
  );
  const recentEnquiriesData = useMemo(
    () =>
      dashboardData.recentEnquiries.map((enquiry) => ({
        id: enquiry._id,
        name: enquiry.name,
        property: enquiry.property,
        date: new Date(enquiry.createdAt).toLocaleDateString('en-IN'),
        status: enquiry.status,
      })),
    [dashboardData.recentEnquiries]
  );

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return recentEnquiriesData;
    return recentEnquiriesData.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.property.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q)
    );
  }, [searchQuery, recentEnquiriesData]);

  const filteredRecentProps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return recentPropertiesData;
    return recentPropertiesData.filter(
      (prop) =>
        prop.title.toLowerCase().includes(q) ||
        prop.location.toLowerCase().includes(q)
    );
  }, [searchQuery, recentPropertiesData]);

  return (
    <div className="min-h-screen w-full bg-[#F4F5F7] text-gray-900 flex">
      
      {/* Left Dark Navigation Sidebar */}
      <aside className="hidden lg:flex lg:w-60 xl:w-64 shrink-0 bg-[#12161f] text-white flex-col justify-between p-4 select-none">
        <div>
          {/* Brand Header */}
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

          {/* Menu Items */}
          <nav className="space-y-1">
            {sidebarLinks.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors ${
                    item.active
                      ? 'bg-[#2b271c] text-white font-bold border border-[#E3B35C]/25'
                      : 'text-white/80 hover:bg-white/5 hover:text-white font-medium'
                  }`}
                >
                  <IconComp
                    className={`w-4 h-4 shrink-0 ${
                      item.active ? 'text-[#E3B35C]' : 'text-white/75'
                    }`}
                  />
                  <span>{item.label}</span>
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

        {/* Bottom Skyline Promo Card & Copyright */}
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

      {/* Main Dashboard Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        
        {/* Top White Utility Bar */}
        <header className="bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search properties, users..."
              className="w-full rounded-full bg-[#F3F4F6] border border-transparent focus:border-[#E3B35C] focus:bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Bell + Admin Profile */}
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
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80"
                alt="Admin Avatar"
                className="w-9 h-9 rounded-full object-cover object-top border border-gray-200"
              />
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-xs font-extrabold text-gray-950">Admin</p>
                <p className="text-[11px] text-gray-500">Super Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </header>

        {/* Dashboard Content Container */}
        <main className="p-4 sm:p-6 lg:px-7 space-y-5">
          
          {/* Welcome Banner */}
          <section className="relative rounded-2xl overflow-hidden bg-[#141923] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80"
              alt="Admin Dashboard Banner"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f131b]/95 via-[#111622]/75 to-[#111622]/25" />

            <div className="relative z-10">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome Back, Admin!
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                Here&apos;s what&apos;s happening with your RealEstate platform today.
              </p>
              <span className="mt-2.5 block w-20 h-[2.5px] rounded-full bg-[#E3B35C]" />
            </div>
          </section>

          {/* 4 KPI Cards Row */}
          {dashboardError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {dashboardError}
            </div>
          )}
          {loadingDashboard && (
            <p className="text-sm text-gray-600">Loading dashboard data...</p>
          )}

          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {kpiCards.map((card) => {
              const IconComp = card.icon;
              const value = {
                properties: dashboardData.stats.totalProperties,
                users: dashboardData.stats.totalUsers,
                enquiries: dashboardData.stats.totalEnquiries,
                bookings: dashboardData.stats.totalBookings,
              }[card.id] || 0;
              return (
                <div
                  key={card.id}
                  className={`rounded-2xl bg-gradient-to-br ${card.tint} border border-gray-200/80 px-4 py-3.5 shadow-2xs flex items-center justify-between gap-3`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}
                    >
                      <IconComp className="w-5 h-5 fill-current" />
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

          {/* Middle Analytics Row: Property Overview + Property Types + Quick Actions */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            
            {/* Property Overview Line Chart (6 cols) */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                  <h2 className="text-sm sm:text-base font-extrabold text-gray-950">
                    Property Overview
                  </h2>
                </div>

                <select
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-gray-700 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  <option value="6m">Last 6 Months</option>
                  <option value="3m">Last 3 Months</option>
                </select>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-end gap-4 text-[11px] font-semibold text-gray-700 mb-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  Buy
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                  Sell
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                  Enquiries
                </span>
              </div>

              {/* SVG Line Chart */}
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 560 178"
                  className="w-full h-44 min-w-[340px]"
                >
                  <defs>
                    <linearGradient id="rentAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {chartTicks.map((tick) => {
                    const y = yFromValue(tick);
                    return (
                      <g key={tick}>
                        <text
                          x="34"
                          y={y + 3}
                          textAnchor="end"
                          className="fill-gray-400 text-[10px] font-medium"
                        >
                          {tick}
                        </text>
                        <line
                          x1="44"
                          y1={y}
                          x2="544"
                          y2={y}
                          stroke="#f1f5f9"
                          strokeWidth="1"
                        />
                      </g>
                    );
                  })}

                  <path d={rentAreaPath} fill="url(#rentAreaGrad)" />
                  <path
                    d={buyPath}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={sellPath}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={rentPath}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {chartData.map((month, idx) => (
                    <circle
                      key={`b-${idx}`}
                      cx={xCoords[idx]}
                      cy={yFromValue(month.buy)}
                      r="3"
                      fill="#2563eb"
                    />
                  ))}
                  {chartData.map((month, idx) => (
                    <circle
                      key={`s-${idx}`}
                      cx={xCoords[idx]}
                      cy={yFromValue(month.sell)}
                      r="3"
                      fill="#10b981"
                    />
                  ))}
                  {chartData.map((month, idx) => (
                    <circle
                      key={`r-${idx}`}
                      cx={xCoords[idx]}
                      cy={yFromValue(month.enquiries)}
                      r="3"
                      fill="#f59e0b"
                    />
                  ))}

                  {chartData.map((month, idx) => (
                    <text
                      key={month.key || month.label || idx}
                      x={xCoords[idx]}
                      y="170"
                      textAnchor="middle"
                      className="fill-gray-500 text-[10px] font-medium"
                    >
                      {month.label}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            {/* Property Types Donut Card (3.5 -> 3 cols) */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                <h2 className="text-sm sm:text-base font-extrabold text-gray-950">
                  Property Types
                </h2>
              </div>

              <div className="flex items-center justify-between gap-2 my-auto">
                {/* Donut Ring */}
                <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                  <div
                    className="h-full w-full rounded-full"
                    style={{ background: propertyTypesGradient }}
                  />
                  <div className="absolute inset-5 rounded-full bg-white flex flex-col items-center justify-center text-center">
                    <span className="text-base font-extrabold text-gray-950 leading-none">
                      {dashboardData.stats.totalProperties || 0}
                    </span>
                    <span className="text-[10px] font-medium text-gray-500 mt-0.5">
                      Total
                    </span>
                  </div>
                </div>

                {/* Breakdown Legend */}
                <div className="space-y-2 flex-1 min-w-0">
                  {propertyTypeBreakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5 text-gray-700 font-medium truncate">
                        <span
                          style={{ backgroundColor: item.color }}
                          className="w-2 h-2 rounded-full shrink-0"
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="font-extrabold text-gray-950 ml-1">
                        {item.count} ({item.percent})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions Grid (3 cols) */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-[#E3B35C]" />
                <h2 className="text-sm sm:text-base font-extrabold text-gray-950">
                  Quick Actions
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5 flex-1">
                <Link
                  to="/admin/sell-requests"
                  className="rounded-xl bg-[#F8F9FA] hover:bg-amber-50/60 border border-gray-200/70 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-colors"
                >
                  <Home className="w-4 h-4 text-gray-900 fill-gray-900" />
                  <span className="text-[11px] font-bold text-gray-800 leading-tight">
                    Review Sell Requests
                  </span>
                </Link>

                <Link
                  to="/admin/users"
                  className="rounded-xl bg-[#F8F9FA] hover:bg-amber-50/60 border border-gray-200/70 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-colors"
                >
                  <UserPlus className="w-4 h-4 text-gray-900" />
                  <span className="text-[11px] font-bold text-gray-800 leading-tight">
                    Manage Users
                  </span>
                </Link>

                <Link
                  to="/admin/enquiries"
                  className="rounded-xl bg-[#F8F9FA] hover:bg-amber-50/60 border border-gray-200/70 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-colors"
                >
                  <Mail className="w-4 h-4 text-gray-900" />
                  <span className="text-[11px] font-bold text-gray-800 leading-tight">
                    View Enquiries
                  </span>
                </Link>

                <Link
                  to="/admin/bookings"
                  className="rounded-xl bg-[#F8F9FA] hover:bg-amber-50/60 border border-gray-200/70 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-colors"
                >
                  <Calendar className="w-4 h-4 text-gray-900" />
                  <span className="text-[11px] font-bold text-gray-800 leading-tight">
                    View Bookings
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* Bottom Row: Recent Properties + Recent Enquiries */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
            
            {/* Recent Properties (7 cols) */}
            <div className="xl:col-span-7 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                  <h2 className="text-sm sm:text-base font-extrabold text-gray-950">
                    Recent Properties
                  </h2>
                </div>

                <Link
                  to="/admin/properties"
                  className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 hover:text-[#D6A64F]"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {filteredRecentProps.map((prop) => {
                  const isLiked = likedIds.includes(prop.id);
                  return (
                    <div
                      key={prop.id}
                      className="rounded-xl border border-gray-200/80 bg-white p-2 shadow-2xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-28 w-full rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={prop.image}
                            alt={prop.title}
                            className="w-full h-full object-cover"
                          />
                          <span
                            className={`absolute top-2 left-2 rounded-md px-2 py-0.5 text-[10px] font-bold ${prop.badgeStyle}`}
                          >
                            {prop.badge}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleLike(prop.id)}
                            aria-label="Toggle Favourite"
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-2xs cursor-pointer"
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                isLiked
                                  ? 'text-red-500 fill-red-500'
                                  : 'text-gray-700'
                              }`}
                            />
                          </button>
                        </div>

                        <h3 className="mt-2.5 text-xs sm:text-sm font-extrabold text-gray-950 truncate">
                          {prop.title}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-500 truncate">
                          <MapPin className="w-3 h-3 text-gray-700 shrink-0" />
                          <span>{prop.location}</span>
                        </p>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold text-[#D69E2E] truncate">
                          {prop.price}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {prop.badge}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Enquiries Table (5 cols) */}
            <div className="xl:col-span-5 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                    <h2 className="text-sm sm:text-base font-extrabold text-gray-950">
                      Recent Enquiries
                    </h2>
                  </div>

                  <Link
                    to="/admin/enquiries"
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 hover:text-[#D6A64F]"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                        <th className="py-2 pr-2">Name</th>
                        <th className="py-2 px-2">Property</th>
                        <th className="py-2 px-2">Date</th>
                        <th className="py-2 pl-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                      {filteredEnquiries.map((row) => (
                        <tr key={row.id} className="hover:bg-gray-50/70">
                          <td className="py-2.5 pr-2 font-bold text-gray-900 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 text-[9px] font-bold inline-flex items-center justify-center shrink-0">
                                {row.name
                                  .split(' ')
                                  .map((part) => part[0])
                                  .slice(0, 2)
                                  .join('')
                                  .toUpperCase()}
                              </span>
                              <span>{row.name}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-gray-600 whitespace-nowrap">
                            {row.property}
                          </td>
                          <td className="py-2.5 px-2 text-gray-500 whitespace-nowrap">
                            {row.date}
                          </td>
                          <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                            <span
                              className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                                row.status === 'Resolved'
                                  ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                  : row.status === 'In Progress'
                                    ? 'bg-blue-50 text-blue-600 border-blue-200'
                                    : 'bg-amber-50 text-amber-600 border-amber-200'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;