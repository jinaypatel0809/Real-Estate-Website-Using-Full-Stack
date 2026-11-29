import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';
import { notifyPropertiesChanged } from '../hooks/useProperties';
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
  Plus,
  Eye,
  PauseCircle,
  Star,
  CalendarDays,
  LayoutGrid,
  List,
  Heart,
  MoreHorizontal,
  MapPin,
  Pencil,
  Trash2,
  X,
  Check,
} from 'lucide-react';

const sidebarLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/admin/dashboard' },
  {
    id: 'properties',
    label: 'Properties',
    icon: Building2,
    to: '/admin/properties',
    active: true,
  },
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
  { id: 'settings', label: 'Settings', icon: Settings, to: '/admin/settings' },
];

const propertyKpis = [
  {
    id: 'total',
    label: 'Total Properties',
    value: '248',
    delta: '↑+12%',
    iconBg: 'bg-blue-100 text-blue-600',
    tint: 'from-blue-50/75 to-white',
    stroke: '#3b82f6',
    sparkPoints: '4,26 20,21 36,24 52,13 68,17 84,7 100,11',
    icon: Home,
  },
  {
    id: 'active',
    label: 'Active Properties',
    value: '212',
    delta: '↑+8%',
    iconBg: 'bg-emerald-100 text-emerald-600',
    tint: 'from-emerald-50/75 to-white',
    stroke: '#10b981',
    sparkPoints: '4,25 22,19 38,22 56,12 74,16 90,8 100,12',
    icon: Eye,
  },
  {
    id: 'sold',
    label: 'Sold Properties',
    value: '36',
    delta: '↑+5%',
    iconBg: 'bg-amber-100 text-amber-600',
    tint: 'from-amber-50/75 to-white',
    stroke: '#f59e0b',
    sparkPoints: '4,26 18,18 34,21 52,10 70,15 86,6 100,10',
    icon: PauseCircle,
  },
  {
    id: 'featured',
    label: 'Featured Properties',
    value: '48',
    delta: '↑+15%',
    iconBg: 'bg-purple-100 text-purple-600',
    tint: 'from-purple-50/75 to-white',
    stroke: '#8b5cf6',
    sparkPoints: '4,24 20,20 38,14 54,18 72,9 88,13 100,7',
    icon: Star,
  },
];

const initialPropertiesList = [
  {
    id: 301,
    title: 'Luxury Villa',
    location: 'Ahmedabad, Gujarat',
    city: 'Ahmedabad',
    type: 'Villa',
    status: 'Active',
    priceNumeric: 35000000,
    priceLabel: '₹ 3,50,00,000',
    area: '4,200 Sq. Ft.',
    bedrooms: 4,
    bathrooms: 4,
    createdOrder: 6,
    liked: false,
    hasMenuDots: true,
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 302,
    title: 'Independent House',
    location: 'Surat, Gujarat',
    city: 'Surat',
    type: 'House',
    status: 'Featured',
    priceNumeric: 18000000,
    priceLabel: '₹ 1,80,00,000',
    area: '2,850 Sq. Ft.',
    bedrooms: 3,
    bathrooms: 3,
    createdOrder: 5,
    liked: true,
    hasMenuDots: false,
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 303,
    title: 'Prime Apartment',
    location: 'Vadodara, Gujarat',
    city: 'Vadodara',
    type: 'Apartment',
    status: 'Active',
    priceNumeric: 4500000,
    priceLabel: '₹ 45,00,000 / Month',
    area: '1,750 Sq. Ft.',
    bedrooms: 3,
    bathrooms: 2,
    createdOrder: 4,
    liked: false,
    hasMenuDots: false,
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 304,
    title: 'Duplex House',
    location: 'Rajkot, Gujarat',
    city: 'Rajkot',
    type: 'House',
    status: 'Sold',
    priceNumeric: 22000000,
    priceLabel: '₹ 2,20,00,000',
    area: '3,100 Sq. Ft.',
    bedrooms: 4,
    bathrooms: 3,
    createdOrder: 3,
    liked: false,
    hasMenuDots: false,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 305,
    title: 'Farm House',
    location: 'Anand, Gujarat',
    city: 'Anand',
    type: 'Farm House',
    status: 'Active',
    priceNumeric: 9500000,
    priceLabel: '₹ 95,00,000',
    area: '6,500 Sq. Ft.',
    bedrooms: 3,
    bathrooms: 3,
    createdOrder: 2,
    liked: false,
    hasMenuDots: false,
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 306,
    title: 'Modern Villa',
    location: 'Gandhinagar, Gujarat',
    city: 'Gandhinagar',
    type: 'Villa',
    status: 'Featured',
    priceNumeric: 42000000,
    priceLabel: '₹ 4,20,00,000',
    area: '4,900 Sq. Ft.',
    bedrooms: 5,
    bathrooms: 5,
    createdOrder: 1,
    liked: true,
    hasMenuDots: false,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
];

const emptyPropertyForm = {
  title: '',
  location: '',
  city: '',
  category: 'residential',
  type: 'Villa',
  status: 'Active',
  priceNumeric: '',
  priceLabel: '',
  area: '',
  bedrooms: '3',
  bathrooms: '3',
  image:
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
};

const propertyCategoryOptions = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'apartments', label: 'Apartments' },
  { value: 'villas', label: 'Villas' },
  { value: 'independent-houses', label: 'Independent Houses' },
  { value: 'plots-land', label: 'Plots & Land' },
  { value: 'office-spaces', label: 'Office Spaces' },
  { value: 'new-projects', label: 'New Projects' },
];

const propertyTypeOptions = [
  'Villa',
  'House',
  'Apartment',
  'Farm House',
  'Plot / Land',
  'Office Space',
  'Showroom',
  'Shop / Retail',
  'Warehouse',
  'New Project',
  'Other',
];

const formatIndianRupees = (num) => {
  const parsed = Number(num);
  if (!Number.isFinite(parsed) || parsed <= 0) return '₹ 0';
  return `₹ ${parsed.toLocaleString('en-IN')}`;
};

const normalizeProperty = (property) => ({
  ...property,
  id: property._id || property.id,
  priceNumeric: Number(property.priceNumeric),
  priceLabel:
    property.priceLabel || formatIndianRupees(property.priceNumeric),
  createdOrder: new Date(property.createdAt || 0).getTime(),
  liked: false,
  hasMenuDots: false,
});

const getStatusBadgeStyle = (status) => {
  switch (status) {
    case 'Featured':
      return 'bg-[#2563eb] text-white';
    case 'Sold':
      return 'bg-[#6b7280] text-white';
    default:
      return 'bg-[#16a34a] text-white';
  }
};

const AdminPropertiesPage = () => {
  const navigate = useNavigate();

  const [properties, setProperties] = useState(initialPropertiesList);
  const [propertyLoadError, setPropertyLoadError] = useState('');
  const [addPropertyError, setAddPropertyError] = useState('');
  const [propertyActionError, setPropertyActionError] = useState('');
  const [isSavingProperty, setIsSavingProperty] = useState(false);
  const [isDeletingProperty, setIsDeletingProperty] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addForm, setAddForm] = useState(emptyPropertyForm);

  const [viewingProperty, setViewingProperty] = useState(null);
  const [editingProperty, setEditingProperty] = useState(null);
  const [editForm, setEditForm] = useState(emptyPropertyForm);
  const [deletingProperty, setDeletingProperty] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadProperties = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/properties`, {
          cache: 'no-store',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Unable to load properties.');
        }
        if (!Array.isArray(data.properties)) {
          throw new Error('The server returned an invalid properties list.');
        }
        if (!cancelled) {
          setProperties(data.properties.map(normalizeProperty));
          setPropertyLoadError('');
        }
      } catch (error) {
        if (!cancelled) {
          setPropertyLoadError(error.message || 'Unable to load properties.');
        }
      }
    };

    loadProperties();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleLike = (id) => {
    setProperties((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, liked: !item.liked } : item
      )
    );
  };

  const openAddModal = () => {
    setAddForm(emptyPropertyForm);
    setAddPropertyError('');
    setIsAddModalOpen(true);
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    const numericVal = Number(addForm.priceNumeric) || 0;
    const trimmedTitle = addForm.title.trim();
    if (!trimmedTitle) return;

    const derivedCity =
      addForm.city.trim() ||
      (addForm.location.includes(',')
        ? addForm.location.split(',')[0].trim()
        : addForm.location.trim()) ||
      'Ahmedabad';

    const syncedLocation = addForm.location.trim()
      ? addForm.location.trim()
      : `${derivedCity}, Gujarat`;

    const propertyPayload = {
      title: trimmedTitle,
      location: syncedLocation,
      city: derivedCity,
      category: addForm.category,
      type: addForm.type,
      status: addForm.status,
      priceNumeric: numericVal,
      priceLabel:
        addForm.priceLabel.trim() || formatIndianRupees(numericVal),
      area: addForm.area.trim() || '2,500 Sq. Ft.',
      bedrooms: Number(addForm.bedrooms) || 3,
      bathrooms: Number(addForm.bathrooms) || 2,
      image:
        addForm.image.trim() || emptyPropertyForm.image,
    };

    setAddPropertyError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/properties`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
        },
        body: JSON.stringify(propertyPayload),
      });
      const data = await response.json();
      if (!response.ok) {
        setAddPropertyError(data.message || 'Unable to add property.');
        return;
      }

      setProperties((prev) => [normalizeProperty(data.property), ...prev]);
      notifyPropertiesChanged();
      setIsAddModalOpen(false);
      setAddForm(emptyPropertyForm);
    } catch (error) {
      setAddPropertyError(error.message || 'Unable to add property.');
    }
  };

  const openViewModal = (prop) => {
    setViewingProperty(prop);
  };

  const openEditModal = (prop) => {
    setPropertyActionError('');
    setEditingProperty(prop);
    setEditForm({
      title: prop.title,
      location: prop.location,
      city: prop.city,
      type: prop.type,
      status: prop.status,
      priceNumeric: String(prop.priceNumeric),
      priceLabel: prop.priceLabel,
      area: prop.area,
      bedrooms: String(prop.bedrooms),
      bathrooms: String(prop.bathrooms),
      image: prop.image,
    });
  };

  const openDeleteModal = (prop) => {
    setPropertyActionError('');
    setDeletingProperty(prop);
  };

  const handleUpdateProperty = async (e) => {
    e.preventDefault();
    if (!editingProperty) return;

    const numericVal = Number(editForm.priceNumeric);
    const syncedLocation = editForm.location.trim()
      ? editForm.location.trim()
      : `${editForm.city}, Gujarat`;
    const derivedCity =
      editForm.city.trim() || syncedLocation.split(',')[0].trim();
    const updates = {
      title: editForm.title.trim(),
      location: syncedLocation,
      city: derivedCity,
      type: editForm.type,
      status: editForm.status,
      priceNumeric: numericVal,
      priceLabel:
        editForm.priceLabel.trim() || formatIndianRupees(numericVal),
      area: editForm.area.trim(),
      bedrooms: Number(editForm.bedrooms),
      bathrooms: Number(editForm.bathrooms),
      image: editForm.image.trim(),
    };

    setPropertyActionError('');
    setIsSavingProperty(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/properties/${editingProperty.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
          body: JSON.stringify(updates),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to update property.');
      }

      const updatedProperty = normalizeProperty(data.property);
      setProperties((previous) =>
        previous.map((item) =>
          item.id === updatedProperty.id ? updatedProperty : item
        )
      );
      notifyPropertiesChanged();
      setEditingProperty(null);
    } catch (error) {
      setPropertyActionError(error.message || 'Unable to update property.');
    } finally {
      setIsSavingProperty(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProperty) return;
    setPropertyActionError('');
    setIsDeletingProperty(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/admin/properties/${deletingProperty.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('adminToken') || ''}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete property.');
      }

      setProperties((previous) =>
        previous.filter((item) => item.id !== deletingProperty.id)
      );
      notifyPropertiesChanged();
      setDeletingProperty(null);
    } catch (error) {
      setPropertyActionError(error.message || 'Unable to delete property.');
    } finally {
      setIsDeletingProperty(false);
    }
  };

  const cityOptions = useMemo(() => {
    const unique = Array.from(new Set(properties.map((p) => p.city)));
    return ['All Cities', ...unique];
  }, [properties]);

  const filteredAndSortedProperties = useMemo(() => {
    const combinedQuery = `${headerSearch} ${filterQuery}`.trim().toLowerCase();

    const filtered = properties.filter((item) => {
      const matchesSearch =
        !combinedQuery ||
        item.title.toLowerCase().includes(combinedQuery) ||
        item.location.toLowerCase().includes(combinedQuery) ||
        item.type.toLowerCase().includes(combinedQuery);

      const matchesType =
        selectedType === 'All Types' || item.type === selectedType;

      const matchesStatus =
        selectedStatus === 'All Status' || item.status === selectedStatus;

      const matchesCity =
        selectedCity === 'All Cities' || item.city === selectedCity;

      return matchesSearch && matchesType && matchesStatus && matchesCity;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-high':
          return b.priceNumeric - a.priceNumeric;
        case 'price-low':
          return a.priceNumeric - b.priceNumeric;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'newest':
        default:
          return b.createdOrder - a.createdOrder;
      }
    });

    return sorted;
  }, [
    properties,
    headerSearch,
    filterQuery,
    selectedType,
    selectedStatus,
    selectedCity,
    sortBy,
  ]);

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

      {/* Main Properties Management Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={headerSearch}
              onChange={(e) => setHeaderSearch(e.target.value)}
              placeholder="Search properties..."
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
              <span className="-top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#ef4444] text-white text-[10px] font-extrabold flex items-center justify-center">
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
          {propertyLoadError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {propertyLoadError}
            </div>
          )}
          {/* Hero Banner with + Add Property CTA */}
          <section className="relative rounded-2xl overflow-hidden bg-[#141923] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80"
              alt="Properties Management Banner"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0e121a]/95 via-[#111622]/75 to-[#111622]/35" />

            <div className="relative z-10">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Properties
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                Manage all properties listed on your platform.
              </p>
              <span className="mt-2.5 block w-20 h-[2.5px] rounded-full bg-[#E3B35C]" />
            </div>

            <button
              type="button"
              onClick={openAddModal}
              className="relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs sm:text-sm font-extrabold px-4 py-2.5 shadow-sm transition-colors self-start sm:self-auto shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.75]" />
              <span>Add Property</span>
            </button>
          </section>

          {/* 4 KPI Stat Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {propertyKpis.map((card) => {
              const IconComp = card.icon;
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
                          {card.value}
                        </span>
                        <span className="text-[11px] font-bold text-emerald-600">
                          {card.delta}
                        </span>
                      </div>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 104 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-20 h-7 shrink-0"
                  >
                    <polyline
                      points={card.sparkPoints}
                      stroke={card.stroke}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              );
            })}
          </section>

          {/* Filter, Sorting & Grid/List Toolbar */}
          <section className="bg-white rounded-2xl border border-gray-200/80 p-3 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[210px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Search by title, location..."
                className="w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#E3B35C] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                <option value="All Types">All Types</option>
                {propertyTypeOptions.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                <option value="All Status">All Status</option>
                <option value="Active">Active</option>
                <option value="Featured">Featured</option>
                <option value="Sold">Sold</option>
              </select>

              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
              >
                {cityOptions.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              <div className="relative inline-flex items-center">
                <CalendarDays className="w-3.5 h-3.5 text-gray-700 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Sort Properties"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white pl-8 pr-3 py-2 text-xs font-semibold text-gray-800 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="title-asc">Title: A to Z</option>
                  <option value="title-desc">Title: Z to A</option>
                </select>
              </div>

              <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#12161f] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List View"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#12161f] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* Properties Grid or List */}
          {filteredAndSortedProperties.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200/80 p-10 text-center">
              <p className="text-sm font-bold text-gray-900">
                No matching properties found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setHeaderSearch('');
                  setFilterQuery('');
                  setSelectedType('All Types');
                  setSelectedStatus('All Status');
                  setSelectedCity('All Cities');
                  setSortBy('newest');
                }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] text-white text-xs font-bold px-4 py-2 cursor-pointer"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredAndSortedProperties.map((prop) => (
                <article
                  key={prop.id}
                  className="bg-white rounded-2xl border border-gray-200/80 p-3 shadow-2xs flex flex-col justify-between hover:border-gray-300 transition-colors"
                >
                  <div>
                    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-100">
                      <img
                        src={prop.image}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />

                      <span
                        className={`absolute top-2.5 left-2.5 rounded-md px-2.5 py-1 text-[11px] font-bold shadow-2xs ${getStatusBadgeStyle(
                          prop.status
                        )}`}
                      >
                        {prop.status}
                      </span>

                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleLike(prop.id)}
                          aria-label="Toggle Favourite"
                          className="w-7 h-7 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-2xs cursor-pointer"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              prop.liked
                                ? 'text-[#ef4444] fill-[#ef4444]'
                                : 'text-gray-800'
                            }`}
                          />
                        </button>

                        {prop.hasMenuDots && (
                          <button
                            type="button"
                            onClick={() => openEditModal(prop)}
                            aria-label="Quick Edit"
                            className="w-7 h-7 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-2xs text-gray-800 cursor-pointer"
                          >
                            <MoreHorizontal className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-3 text-base font-extrabold text-gray-950 truncate">
                      {prop.title}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-600 truncate">
                      <MapPin className="w-3.5 h-3.5 text-gray-800 shrink-0" />
                      <span>{prop.location}</span>
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-extrabold text-[#E59A1C]">
                        {prop.priceLabel}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-md bg-gray-100 border border-gray-200/80 px-2.5 py-1 text-[11px] font-bold text-gray-800 shrink-0">
                        <Home className="w-3 h-3 text-gray-700" />
                        <span>{prop.type}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-gray-100 grid grid-cols-3 divide-x divide-gray-200 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => openViewModal(prop)}
                      className="inline-flex items-center justify-center gap-1.5 py-1 text-gray-800 hover:text-gray-950 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(prop)}
                      className="inline-flex items-center justify-center gap-1.5 py-1 text-gray-800 hover:text-[#D69E2E] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openDeleteModal(prop)}
                      className="inline-flex items-center justify-center gap-1.5 py-1 text-gray-800 hover:text-[#dc2626] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              ))}
            </section>
          ) : (
            <section className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-[11px] font-bold text-gray-600">
                      <th className="py-3 px-4">Property</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs">
                    {filteredAndSortedProperties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-gray-50/70">
                        <td className="py-3 px-4 font-extrabold text-gray-950">
                          <div className="flex items-center gap-3">
                            <img
                              src={prop.image}
                              alt={prop.title}
                              className="w-12 h-10 rounded-lg object-cover shrink-0"
                            />
                            <span>{prop.title}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{prop.location}</td>
                        <td className="py-3 px-4 font-semibold text-gray-800">
                          {prop.type}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${getStatusBadgeStyle(
                              prop.status
                            )}`}
                          >
                            {prop.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-extrabold text-[#E59A1C] whitespace-nowrap">
                          {prop.priceLabel}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openViewModal(prop)}
                              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1 font-bold text-gray-800 hover:bg-gray-100 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(prop)}
                              className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50/60 px-2.5 py-1 font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openDeleteModal(prop)}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50/60 px-2.5 py-1 font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* ADD PROPERTY MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-gray-200 p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                <h3 className="text-lg font-extrabold text-gray-950">
                  Add New Property
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close Add Modal"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddProperty} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sky Penthouse"
                    value={addForm.title}
                    onChange={(e) =>
                      setAddForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SG Highway, Ahmedabad"
                    value={addForm.location}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmedabad"
                    value={addForm.city}
                    onChange={(e) =>
                      setAddForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property Category *
                  </label>
                  <select
                    required
                    value={addForm.category}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                  >
                    {propertyCategoryOptions.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property Type
                  </label>
                  <select
                    value={addForm.type}
                    onChange={(e) =>
                      setAddForm((prev) => ({ ...prev, type: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                  >
                    {propertyTypeOptions.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Status
                  </label>
                  <select
                    value={addForm.status}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Featured">Featured</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Numeric Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 27500000"
                    value={addForm.priceNumeric}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        priceNumeric: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Display Price Text (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₹ 2,75,00,000"
                    value={addForm.priceLabel}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        priceLabel: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 3,200 Sq. Ft."
                    value={addForm.area}
                    onChange={(e) =>
                      setAddForm((prev) => ({ ...prev, area: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    value={addForm.bedrooms}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        bedrooms: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    value={addForm.bathrooms}
                    onChange={(e) =>
                      setAddForm((prev) => ({
                        ...prev,
                        bathrooms: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={addForm.image}
                  onChange={(e) =>
                    setAddForm((prev) => ({ ...prev, image: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                />
              </div>

              {addPropertyError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {addPropertyError}
                </div>
              )}

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-5 py-2 shadow-xs cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Save Property</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW PROPERTY MODAL */}
      {viewingProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
            <div className="relative h-52 w-full bg-gray-100">
              <img
                src={viewingProperty.image}
                alt={viewingProperty.title}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-3 left-3 rounded-md px-2.5 py-1 text-xs font-bold ${getStatusBadgeStyle(
                  viewingProperty.status
                )}`}
              >
                {viewingProperty.status}
              </span>
              <button
                type="button"
                onClick={() => setViewingProperty(null)}
                aria-label="Close Preview"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 text-gray-900 flex items-center justify-center shadow-xs cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-950">
                    {viewingProperty.title}
                  </h3>
                  <p className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{viewingProperty.location}</span>
                  </p>
                </div>
                <span className="text-base font-extrabold text-[#E59A1C]">
                  {viewingProperty.priceLabel}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-2 text-center">
                <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-2.5">
                  <p className="text-[10px] font-semibold text-gray-500">Type</p>
                  <p className="text-xs font-extrabold text-gray-900 mt-0.5">
                    {viewingProperty.type}
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-2.5">
                  <p className="text-[10px] font-semibold text-gray-500">Area</p>
                  <p className="text-xs font-extrabold text-gray-900 mt-0.5">
                    {viewingProperty.area}
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-2.5">
                  <p className="text-[10px] font-semibold text-gray-500">
                    BHK / Baths
                  </p>
                  <p className="text-xs font-extrabold text-gray-900 mt-0.5">
                    {viewingProperty.bedrooms} BHK • {viewingProperty.bathrooms} Bath
                  </p>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = viewingProperty;
                    setViewingProperty(null);
                    openEditModal(target);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-bold px-4 py-2 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Property</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewingProperty(null)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT & UPDATE PROPERTY MODAL */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-gray-200 p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#E3B35C]" />
                <h3 className="text-lg font-extrabold text-gray-950">
                  Edit &amp; Update Property
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProperty(null)}
                aria-label="Close Edit Modal"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {propertyActionError && (
              <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {propertyActionError}
              </p>
            )}

            <form onSubmit={handleUpdateProperty} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, title: e.target.value }))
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
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.city}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Property Type
                  </label>
                  <select
                    value={editForm.type}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, type: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none cursor-pointer"
                  >
                    {propertyTypeOptions.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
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
                    <option value="Featured">Featured</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Display Price Text
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.priceLabel}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        priceLabel: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Numeric Price (for Sorting ₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={editForm.priceNumeric}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        priceNumeric: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Area
                  </label>
                  <input
                    type="text"
                    value={editForm.area}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, area: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    value={editForm.bedrooms}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        bedrooms: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    value={editForm.bathrooms}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        bathrooms: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={editForm.image}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, image: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-gray-900 focus:border-[#E3B35C] focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingProperty}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F2A91E] hover:bg-[#dc9510] text-white text-xs font-extrabold px-5 py-2 shadow-xs cursor-pointer disabled:opacity-60"
                >
                  <Check className="w-4 h-4" />
                  <span>{isSavingProperty ? 'Updating...' : 'Update Property'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 text-red-600 mb-2">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-950">
                Delete Property?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Are you sure you want to remove{' '}
              <span className="font-extrabold text-gray-950">
                {deletingProperty.title}
              </span>{' '}
              ({deletingProperty.location}) from the listings?
            </p>

            {propertyActionError && (
              <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {propertyActionError}
              </p>
            )}

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeletingProperty(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeletingProperty}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#dc2626] hover:bg-red-700 text-white text-xs font-extrabold px-4 py-2 cursor-pointer disabled:opacity-60"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isDeletingProperty ? 'Deleting...' : 'Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPropertiesPage;