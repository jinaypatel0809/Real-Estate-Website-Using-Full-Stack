import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';
import {
  Home,
  ChevronRight,
  Zap,
  ShieldCheck,
  Handshake,
  User,
  Phone,
  Mail,
  FileText,
  IndianRupee,
  Maximize2,
  MapPin,
  CloudUpload,
  Send,
  X,
  CheckCircle2,
} from 'lucide-react';

const whySellItems = [
  {
    id: 'buyers',
    title: 'Reach Genuine',
    subtitle: 'Buyers',
    icon: Home,
  },
  {
    id: 'process',
    title: 'Quick & Easy',
    subtitle: 'Process',
    icon: Zap,
  },
  {
    id: 'secure',
    title: 'Safe & Secure',
    subtitle: 'Transactions',
    icon: ShieldCheck,
  },
  {
    id: 'support',
    title: 'Professional',
    subtitle: 'Support',
    icon: Handshake,
  },
];

const getCurrentUser = () => {
  try {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    return user && typeof user === 'object' ? user : {};
  } catch {
    return {};
  }
};

const SellPropertyFormPage = () => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState(() => {
    const currentUser = getCurrentUser();
    return {
      fullName: currentUser.fullName || '',
      phone: currentUser.phone || '',
      email: currentUser.email || '',
      propertyType: '',
      propertyCategory: '',
      propertyFor: '',
      propertyTitle: '',
      propertyDescription: '',
      price: '',
      area: '',
      location: '',
    };
  });

  const [photos, setPhotos] = useState([]);
  const [formError, setFormError] = useState('');
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [submittedDetails, setSubmittedDetails] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formError) {
      setFormError('');
      setNeedsSignIn(false);
    }
  };

  const handlePhotoSelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const validFiles = [];
    for (const file of files) {
      const isValidType = ['image/jpeg', 'image/jpg', 'image/png'].includes(
        file.type
      );
      const isUnder5MB = file.size <= 5 * 1024 * 1024;
      if (!isValidType) {
        setFormError('Only JPG and PNG images are allowed.');
        return;
      }
      if (!isUnder5MB) {
        setFormError('Each photo must be 5MB or smaller.');
        return;
      }
      validFiles.push({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        name: file.name,
        url: URL.createObjectURL(file),
        file,
      });
    }

    if (photos.length + validFiles.length > 5) {
      validFiles.forEach((photo) => URL.revokeObjectURL(photo.url));
      setFormError('You can upload a maximum of 5 photos.');
      return;
    }

    setFormError('');
    setPhotos((prev) => [...prev, ...validFiles]);
    e.target.value = '';
  };

  const handleRemovePhoto = (id) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.propertyType ||
      !formData.propertyCategory ||
      !formData.propertyFor ||
      !formData.propertyTitle.trim() ||
      !formData.propertyDescription.trim() ||
      !formData.price.trim() ||
      !formData.location.trim()
    ) {
      setFormError('Please fill in all required (*) property details.');
      return;
    }

    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      setNeedsSignIn(true);
      setFormError('Please sign in before submitting your property for review.');
      return;
    }

    if (photos.length === 0) {
      setFormError('Please upload at least one property photo (JPG or PNG).');
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    try {
      const requestBody = new FormData();
      Object.entries(formData).forEach(([field, value]) => {
        requestBody.append(field, value);
      });
      photos.forEach((photo) => requestBody.append('photos', photo.file));

      const response = await fetch(`${API_BASE_URL}/api/sell-requests`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
        body: requestBody,
      });
      const data = await response.json();
      if (response.status === 401 || response.status === 403) {
        setNeedsSignIn(true);
      }
      if (!response.ok) throw new Error(data.message || 'Unable to submit property.');

      setNeedsSignIn(false);
      setSubmittedDetails({
        title: formData.propertyTitle.trim(),
        owner: formData.fullName.trim(),
        location: formData.location.trim(),
        photoCount: photos.length,
      });
      photos.forEach((photo) => URL.revokeObjectURL(photo.url));
      setPhotos([]);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        propertyType: '',
        propertyCategory: '',
        propertyFor: '',
        propertyTitle: '',
        propertyDescription: '',
        price: '',
        area: '',
        location: '',
      });
    } catch (submissionError) {
      setFormError(submissionError.message || 'Unable to submit property.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-64 sm:h-72 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80"
          alt="Sell Property Luxury Villa Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/70 to-[#11141a]/30" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/85 mb-3">
            <Link to="/" className="hover:text-[#E3B35C] inline-flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-[#E3B35C]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <Link to="/sell" className="hover:text-[#E3B35C]">
              Sell
            </Link>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Sell <span className="text-[#E3B35C]">Property</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
            List your property with us and <br />
            reach genuine buyers quickly!
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Content Container */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          
          {/* Left Column: Why Sell with Us + Promo Building Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Why Sell with Us Card */}
            <div className="rounded-3xl bg-[#F9F4EC] border border-amber-900/10 p-6 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight mb-5">
                Why Sell with Us?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                {whySellItems.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#E9DFC9] flex items-center justify-center text-gray-900 shrink-0">
                        <IconComp
                          className={`w-5 h-5 ${
                            item.id === 'buyers' || item.id === 'process'
                              ? 'fill-gray-900 text-gray-900'
                              : 'text-gray-900'
                          }`}
                        />
                      </div>
                      <div className="leading-snug">
                        <p className="text-xs font-extrabold text-gray-950">
                          {item.title}
                        </p>
                        <p className="text-xs font-extrabold text-gray-950">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Tall Building Showcase Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-md border border-gray-200/80 h-[420px] sm:h-[470px] bg-[#161a22]">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"
                alt="Turn Your Property Into Opportunity"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f131a]/95 via-[#0f131a]/25 to-transparent" />

              <div className="relative z-10 h-full p-6 flex flex-col justify-end">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight">
                  Turn Your Property <br />
                  Into <span className="text-[#E3B35C]">Opportunity</span>
                </h3>
                <span className="mt-2.5 block w-32 h-[3px] rounded-full bg-[#E3B35C]" />
              </div>
            </div>
          </div>

          {/* Right Column: Submit Your Property Details Form (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-xs">
            {/* Form Header with House + SALE Badge */}
            <div className="flex items-center gap-3.5 mb-7">
              <div className="relative w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
                <Home className="w-6 h-6 text-[#1f242d]" />
                <span className="-bottom-1.5 right-0 rounded bg-[#dc2626] text-white text-[9px] font-extrabold px-1.5 py-0.5 leading-none tracking-wide shadow-2xs">
                  SALE
                </span>
              </div>

              <span className="w-1 h-11 rounded-full bg-[#D6A64F] shrink-0" />

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
                  Submit Your Property Details
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Fill in the details below to list your property for sale.
                </p>
              </div>
            </div>

            {/* Success Alert */}
            {submittedDetails && (
              <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm text-emerald-950 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold">
                      Property Submitted Successfully!
                    </p>
                    <p className="mt-0.5 text-emerald-800">
                      &ldquo;{submittedDetails.title}&rdquo; ({submittedDetails.location}) by{' '}
                      {submittedDetails.owner} is waiting for admin approval with{' '}
                      {submittedDetails.photoCount} photo(s).
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedDetails(null)}
                  className="text-xs font-bold underline text-emerald-900 cursor-pointer shrink-0"
                >
                  Close
                </button>
              </div>
            )}

            {/* Validation Error Alert */}
            {formError && (
              <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700">
                {formError}
                {needsSignIn && (
                  <Link
                    to="/login"
                    state={{ from: '/admin/add-property' }}
                    className="ml-1 underline"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Full Name * + Phone Number * */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Full Name <span className="text-[#D6A64F]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-800 fill-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Phone Number <span className="text-[#D6A64F]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-800 fill-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <span className="text-xs sm:text-sm font-bold text-gray-700 absolute left-9.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="Enter mobile number"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-17 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email Address + Property Type * */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Property Type <span className="text-[#D6A64F]">*</span>
                  </label>
                  <select
                    required
                    value={formData.propertyType}
                    onChange={(e) => handleChange('propertyType', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 focus:border-[#D6A64F] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Property Type</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Independent House">Independent House</option>
                    <option value="Plot / Land">Plot / Land</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Property Category * + Property For * */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Property Category <span className="text-[#D6A64F]">*</span>
                  </label>
                  <select
                    required
                    value={formData.propertyCategory}
                    onChange={(e) =>
                      handleChange('propertyCategory', e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 focus:border-[#D6A64F] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Plots & Land">Plots &amp; Land</option>
                    <option value="New Projects">New Projects</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Property For <span className="text-[#D6A64F]">*</span>
                  </label>
                  <select
                    required
                    value={formData.propertyFor}
                    onChange={(e) => handleChange('propertyFor', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 focus:border-[#D6A64F] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select For Sale</option>
                    <option value="For Sale">For Sale</option>
                    <option value="Sale - Ready to Move">Sale - Ready to Move</option>
                    <option value="Sale - Under Construction">
                      Sale - Under Construction
                    </option>
                  </select>
                </div>
              </div>

              {/* Row 4: Property Title * */}
              <div>
                <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                  Property Title <span className="text-[#D6A64F]">*</span>
                </label>
                <div className="relative">
                  <Home className="w-4 h-4 text-gray-800 fill-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={formData.propertyTitle}
                    onChange={(e) => handleChange('propertyTitle', e.target.value)}
                    placeholder="e.g. 3 BHK Luxury Apartment"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 5: Property Description * */}
              <div>
                <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                  Property Description <span className="text-[#D6A64F]">*</span>
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-gray-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={formData.propertyDescription}
                    onChange={(e) =>
                      handleChange('propertyDescription', e.target.value)
                    }
                    placeholder="Write about your property..."
                    className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 6: Price (₹) * + Area (Sq. Ft.) + Location * */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Price (₹) <span className="text-[#D6A64F]">*</span>
                  </label>
                  <div className="relative">
                    <IndianRupee className="w-4 h-4 text-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.price}
                      onChange={(e) => handleChange('price', e.target.value)}
                      placeholder="Enter price"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Area (Sq. Ft.)
                  </label>
                  <div className="relative">
                    <Maximize2 className="w-4 h-4 text-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={formData.area}
                      onChange={(e) => handleChange('area', e.target.value)}
                      placeholder="Enter area"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                    Location <span className="text-[#D6A64F]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-800 fill-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      placeholder="Enter location"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 7: Upload Photos * */}
              <div>
                <label className="block text-xs font-extrabold text-gray-950 mb-1.5">
                  Upload Photos <span className="text-[#D6A64F]">*</span>
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png"
                  multiple
                  onChange={handlePhotoSelect}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className="w-full rounded-2xl border-1.5 border-dashed border-gray-300 hover:border-[#D6A64F] bg-[#FAFAFA] hover:bg-amber-50/30 py-6 px-4 text-center transition-colors cursor-pointer"
                >
                  <CloudUpload className="w-7 h-7 text-gray-700 mx-auto mb-1.5" />
                  <p className="text-xs sm:text-sm font-extrabold text-gray-950">
                    Click to upload photos
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    JPG, PNG (Max 5MB each)
                  </p>
                </div>

                {/* Selected Photo Thumbnails */}
                {photos.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
                      >
                        <img
                          src={photo.url}
                          alt={photo.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(photo.id)}
                          aria-label="Remove Photo"
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Property CTA Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-sm font-bold py-3.5 shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Property'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellPropertyFormPage;