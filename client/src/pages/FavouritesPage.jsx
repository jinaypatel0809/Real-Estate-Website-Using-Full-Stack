import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  User,
  FileText,
  Building2,
  Settings,
  LogOut,
  Home,
  ArrowRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Trash2,
} from 'lucide-react';

const initialFavouriteProperties = [
  {
    id: 1201,
    title: 'Luxury Villa',
    location: 'Jagatpur, Ahmedabad',
    priceText: '₹ 3,50,00,000',
    purpose: 'For Sale',
    bhk: 4,
    baths: 4,
    areaText: '3,500 Sq.Ft.',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 1202,
    title: 'Independent House',
    location: 'Vastrapur, Ahmedabad',
    priceText: '₹ 1,80,00,000',
    purpose: 'For Sale',
    bhk: 3,
    baths: 2,
    areaText: '1,800 Sq.Ft.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 1203,
    title: 'Prime Plot',
    location: 'Surat',
    priceText: '₹ 1,50,00,000',
    purpose: 'For Sale',
    isPlot: true,
    areaText: '0 Sq.Yd.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
];

const sidebarNavItems = [
  { id: 'profile', label: 'My Profile', icon: User, to: '/profile' },
  { id: 'favourites', label: 'Favourites', icon: Heart, to: '/favourites', active: true },
  { id: 'inquiries', label: 'My Inquiries', icon: FileText, to: '/inquiries' },
  { id: 'listings', label: 'My Listings', icon: Building2, to: '/admin/add-property' },
  { id: 'settings', label: 'Settings', icon: Settings, to: '/settings' },
];

const FavouritesPage = () => {
  const [savedProperties, setSavedProperties] = useState(
    initialFavouriteProperties
  );

  const handleRemoveProperty = (id) => {
    setSavedProperties((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setSavedProperties([]);
  };

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner */}
      <section className="relative w-full h-56 sm:h-64 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Saved Favourites Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/70 to-[#11141a]/30" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Favourites
            </h1>
            <Heart className="w-9 h-9 sm:w-11 sm:h-11 text-[#E3B35C] fill-[#E3B35C]" />
          </div>

          <p className="mt-2 text-xs sm:text-sm text-white/85">
            Your saved properties, all in one place.
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Content Layout: Left Profile Sidebar + Right Favourites Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          
          {/* Left Account Sidebar (3 cols) */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white rounded-3xl border border-gray-200/80 p-5 shadow-xs">
              {/* User Info */}
              <div className="flex flex-col items-center text-center pb-4 border-b border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
                  alt="Jinay Patel"
                  className="w-20 h-20 rounded-full object-cover object-top border-2 border-[#E3B35C]/40 shadow-2xs"
                />
                <h2 className="mt-3 text-base font-extrabold text-gray-950">
                  Jinay Patel
                </h2>
                <p className="text-xs text-gray-500 mt-0.5 truncate max-w-full">
                  jinaypatel0809@gmail.com
                </p>
              </div>

              {/* Navigation Links */}
              <nav className="mt-3 space-y-1">
                {sidebarNavItems.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors ${
                        item.active
                          ? 'bg-[#FBF5E8] text-gray-950 font-extrabold'
                          : 'text-gray-700 hover:bg-gray-50 font-medium'
                      }`}
                    >
                      <IconComp
                        className={`w-4 h-4 shrink-0 ${
                          item.active
                            ? 'text-[#D6A64F] fill-[#D6A64F]'
                            : 'text-gray-800'
                        }`}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                <Link
                  to="/login"
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                >
                  <LogOut className="w-4 h-4 text-gray-800 shrink-0" />
                  <span>Logout</span>
                </Link>
              </nav>

              {/* Sidebar Promo Box */}
              <div className="mt-5 rounded-2xl bg-[#F9F4EC] border border-amber-900/10 p-4 text-center">
                <div className="w-9 h-9 rounded-xl bg-white border border-amber-200/80 flex items-center justify-center mx-auto mb-2.5 shadow-2xs">
                  <Home className="w-5 h-5 text-[#D6A64F]" />
                </div>
                <h3 className="text-sm font-extrabold text-gray-950 leading-snug">
                  Looking for <br />
                  something special?
                </h3>
                <p className="mt-1 text-[11px] text-gray-600 leading-relaxed">
                  Explore more properties and find your dream home.
                </p>
                <Link
                  to="/properties"
                  className="mt-3.5 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs font-semibold py-2.5 px-3 shadow-xs transition-colors"
                >
                  <span>Browse Properties</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Panel: My Favourites Grid / Empty State (9 cols) */}
          <div className="lg:col-span-9">
            {/* Top Bar: My Favourites (N) + Clear All */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight">
                  My Favourites ({savedProperties.length})
                </h2>
              </div>

              {savedProperties.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 text-xs font-bold px-4 py-2 shadow-2xs transition-colors cursor-pointer"
                >
                  <span>Clear All</span>
                  <Trash2 className="w-3.5 h-3.5 text-gray-800" />
                </button>
              )}
            </div>

            {savedProperties.length === 0 ? (
              /* Empty State Card */
              <div className="bg-white rounded-3xl border border-gray-200/80 py-14 px-6 text-center shadow-xs flex flex-col items-center justify-center">
                {/* House + Heart Illustration */}
                <div className="relative mb-5">
                  <svg
                    viewBox="0 0 180 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-44 h-28 mx-auto"
                  >
                    <ellipse cx="26" cy="54" rx="14" ry="6" fill="#E5E7EB" />
                    <ellipse cx="154" cy="48" rx="16" ry="7" fill="#E5E7EB" />
                    <rect x="20" y="76" width="5" height="22" rx="2" fill="#9CA3AF" />
                    <circle cx="22.5" cy="69" r="9" fill="#D1D5DB" />
                    <rect x="155" y="76" width="5" height="22" rx="2" fill="#9CA3AF" />
                    <circle cx="157.5" cy="69" r="9" fill="#D1D5DB" />
                    <path
                      d="M42 56L90 22L138 56V98H42V56Z"
                      fill="#F3F4F6"
                      stroke="#D1D5DB"
                      strokeWidth="2"
                    />
                    <path
                      d="M36 58L90 20L144 58"
                      stroke="#9CA3AF"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <rect x="78" y="68" width="24" height="30" rx="2" fill="#E5E7EB" />
                    <line
                      x1="28"
                      y1="98"
                      x2="152"
                      y2="98"
                      stroke="#D1D5DB"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <span className="w-12 h-12 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center absolute right-3 bottom-2">
                    <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950">
                  No Favourites Yet!
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-600 max-w-sm leading-relaxed">
                  Start exploring properties and add them to your favourites for quick access.
                </p>

                <Link
                  to="/properties"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-sm transition-colors"
                >
                  <span>Browse Properties</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              /* Saved Favourites Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {savedProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Box */}
                      <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* For Sale Badge */}
                        <span className="absolute top-3 left-3 rounded-lg bg-[#D6A64F] text-white text-[11px] font-bold px-2.5 py-1 shadow-xs">
                          {prop.purpose}
                        </span>

                        {/* Red Heart Toggle */}
                        <button
                          type="button"
                          onClick={() => handleRemoveProperty(prop.id)}
                          aria-label="Remove from Favourites"
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                        >
                          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                        </button>
                      </div>

                      {/* Details */}
                      <div className="pt-3.5 px-1.5">
                        <h3 className="text-base font-extrabold text-gray-950 line-clamp-1">
                          {prop.title}
                        </h3>

                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                          <span>{prop.location}</span>
                        </div>

                        <div className="mt-2">
                          <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                            {prop.priceText}
                          </span>
                        </div>

                        {/* Specs Row */}
                        {prop.isPlot ? (
                          <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-gray-600">
                            <BedDouble className="w-3.5 h-3.5 text-gray-700" />
                            <span>{prop.areaText}</span>
                          </div>
                        ) : (
                          <div className="mt-2.5 flex items-center justify-between text-xs font-medium text-gray-600">
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5 text-gray-700" />
                              {prop.bhk} BHK
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Bath className="w-3.5 h-3.5 text-gray-700" />
                              {prop.baths} Bath
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {prop.areaText}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons: View Details + Remove */}
                    <div className="mt-4 pt-3 border-t border-gray-100 px-1 flex items-center gap-2">
                      <Link
                        to={`/property/${prop.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 text-[11px] font-bold py-2.5 px-2.5 transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleRemoveProperty(prop.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1f242d] hover:bg-red-600 text-white text-[11px] font-semibold py-2.5 px-3 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavouritesPage;