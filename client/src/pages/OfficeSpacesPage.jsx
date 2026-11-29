import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  MapPin,
  IndianRupee,
  Building2,
  Sofa,
  Maximize2,
  RotateCcw,
  Search,
  Heart,
  ArrowRight,
  ShieldCheck,
  Handshake,
  TrendingUp,
  Headphones,
  Phone,
} from 'lucide-react';

const officeSpacesList = [
  {
    id: 801,
    title: 'Premium Office Space',
    location: 'Ahmedabad',
    priceValue: 45000,
    priceText: '₹ 45,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Office Space',
    areaValue: 800,
    areaText: '800 Sq.Ft.',
    furnishing: 'Furnished',
    popularScore: 99,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 802,
    title: 'Commercial Office Space',
    location: 'Gandhinagar',
    priceValue: 12500000,
    priceText: '₹ 1,25 Cr',
    purpose: 'For Sale',
    propertyType: 'Business Center',
    areaValue: 1500,
    areaText: '1,500 Sq.Ft.',
    furnishing: 'Semi-Furnished',
    popularScore: 96,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 803,
    title: 'Office Space for Rent',
    location: 'Surat',
    priceValue: 60000,
    priceText: '₹ 60,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Office Space',
    areaValue: 1200,
    areaText: '1,200 Sq.Ft.',
    furnishing: 'Furnished',
    popularScore: 94,
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 804,
    title: 'Business Office Space',
    location: 'Vadodara',
    priceValue: 21000000,
    priceText: '₹ 2.10 Cr',
    purpose: 'For Sale',
    propertyType: 'Business Center',
    areaValue: 2000,
    areaText: '2,000 Sq.Ft.',
    furnishing: 'Unfurnished',
    popularScore: 92,
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 805,
    title: 'Corporate Office Space',
    location: 'Ahmedabad',
    priceValue: 75000,
    priceText: '₹ 75,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Co-Working Space',
    areaValue: 1000,
    areaText: '1,000 Sq.Ft.',
    furnishing: 'Furnished',
    popularScore: 97,
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 806,
    title: 'Office Space for Sale',
    location: 'Rajkot',
    priceValue: 9000000,
    priceText: '₹ 90 Lakh',
    purpose: 'For Sale',
    propertyType: 'Retail Space',
    areaValue: 1800,
    areaText: '1,800 Sq.Ft.',
    furnishing: 'Semi-Furnished',
    popularScore: 90,
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 807,
    title: 'Startup Flex Desk Suite',
    location: 'Ahmedabad',
    priceValue: 28000,
    priceText: '₹ 28,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Co-Working Space',
    areaValue: 420,
    areaText: '420 Sq.Ft.',
    furnishing: 'Furnished',
    popularScore: 88,
    image:
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 808,
    title: 'GIFT City Executive Suite',
    location: 'Gandhinagar',
    priceValue: 28500000,
    priceText: '₹ 2.85 Cr',
    purpose: 'For Sale',
    propertyType: 'Office Space',
    areaValue: 2600,
    areaText: '2,600 Sq.Ft.',
    furnishing: 'Furnished',
    popularScore: 95,
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 809,
    title: 'High-Street Commercial Hub',
    location: 'Surat',
    priceValue: 16500000,
    priceText: '₹ 1.65 Cr',
    purpose: 'For Sale',
    propertyType: 'Retail Space',
    areaValue: 1650,
    areaText: '1,650 Sq.Ft.',
    furnishing: 'Semi-Furnished',
    popularScore: 91,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
];

const officeTypes = [
  'Office Space',
  'Co-Working Space',
  'Business Center',
  'Retail Space',
];

const furnishingOptions = ['Furnished', 'Semi-Furnished', 'Unfurnished'];

const areaRanges = [
  { label: '100 – 500 Sq.Ft.', value: '100-500' },
  { label: '501 – 1,000 Sq.Ft.', value: '501-1000' },
  { label: '1001 – 2000 Sq.Ft.', value: '1001-2000' },
  { label: 'Above 2000 Sq.Ft.', value: 'above-2000' },
];

const highlights = [
  {
    icon: MapPin,
    title: 'Prime Locations\nin Top Cities',
  },
  {
    icon: Handshake,
    title: 'Verified Listings\n& Trusted Deals',
  },
  {
    icon: TrendingUp,
    title: 'Ideal for\nBusiness Growth',
  },
  {
    icon: Headphones,
    title: '24/7 Support\nfor You',
  },
];

const OfficeSpacesPage = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    propertyType: '',
    furnishing: '',
    areaRange: '',
    sortBy: 'popular',
  });

  const [favourites, setFavourites] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const toggleOption = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? '' : value,
    }));
    setCurrentPage(1);
  };

  const toggleFavourite = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setFilters({
      location: '',
      budget: '',
      propertyType: '',
      furnishing: '',
      areaRange: '',
      sortBy: 'popular',
    });
    setCurrentPage(1);
  };

  const filteredOffices = useMemo(() => {
    let list = [...officeSpacesList];

    if (filters.location) {
      list = list.filter(
        (item) => item.location.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.propertyType) {
      list = list.filter(
        (item) =>
          item.propertyType.toLowerCase() === filters.propertyType.toLowerCase()
      );
    }

    if (filters.furnishing) {
      list = list.filter(
        (item) =>
          item.furnishing.toLowerCase() === filters.furnishing.toLowerCase()
      );
    }

    if (filters.areaRange) {
      if (filters.areaRange === '100-500') {
        list = list.filter((item) => item.areaValue >= 100 && item.areaValue <= 500);
      } else if (filters.areaRange === '501-1000') {
        list = list.filter((item) => item.areaValue >= 501 && item.areaValue <= 1000);
      } else if (filters.areaRange === '1001-2000') {
        list = list.filter(
          (item) => item.areaValue >= 1001 && item.areaValue <= 2000
        );
      } else if (filters.areaRange === 'above-2000') {
        list = list.filter((item) => item.areaValue > 2000);
      }
    }

    if (filters.budget) {
      if (filters.budget === 'rent') {
        list = list.filter((item) => item.purpose === 'For Rent');
      } else if (filters.budget === 'under-1.5cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue < 15000000
        );
      } else if (filters.budget === '1.5cr-2.5cr') {
        list = list.filter(
          (item) =>
            item.purpose === 'For Sale' &&
            item.priceValue >= 15000000 &&
            item.priceValue <= 25000000
        );
      } else if (filters.budget === 'above-2.5cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue > 25000000
        );
      }
    }

    if (filters.sortBy === 'price-low') {
      list.sort((a, b) => a.priceValue - b.priceValue);
    } else if (filters.sortBy === 'price-high') {
      list.sort((a, b) => b.priceValue - a.priceValue);
    } else {
      list.sort((a, b) => b.popularScore - a.popularScore);
    }

    return list;
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredOffices.length / itemsPerPage));
  const paginatedOffices = filteredOffices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-60 sm:h-68 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
          alt="Office Spaces Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/70 to-[#11141a]/35" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/85 mb-3">
            <Link to="/" className="hover:text-[#E3B35C] inline-flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-[#E3B35C]" />
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <Link to="/properties" className="hover:text-[#E3B35C]">
              Properties
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span className="text-white font-medium">Office Spaces</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Office <span className="text-[#E3B35C]">Spaces</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85">
            Premium commercial spaces for your business growth
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Layout: Left Sidebar + Right Office Spaces Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Filter Properties (3 cols) */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <Building2 className="w-4 h-4 text-[#D6A64F]" />
              <h2 className="text-base font-extrabold text-gray-950">
                Filter Properties
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCurrentPage(1);
              }}
              className="mt-5 space-y-6"
            >
              {/* Location */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2">
                  <MapPin className="w-4 h-4 text-gray-900 fill-gray-900" />
                  <span>Location</span>
                </label>
                <select
                  value={filters.location}
                  onChange={(e) => {
                    setFilters((prev) => ({ ...prev, location: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 focus:border-[#D6A64F] focus:outline-none cursor-pointer"
                >
                  <option value="">Select Location</option>
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Gandhinagar">Gandhinagar</option>
                  <option value="Surat">Surat</option>
                  <option value="Vadodara">Vadodara</option>
                  <option value="Rajkot">Rajkot</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2">
                  <IndianRupee className="w-4 h-4 text-gray-900" />
                  <span>Price Range</span>
                </label>
                <select
                  value={filters.budget}
                  onChange={(e) => {
                    setFilters((prev) => ({ ...prev, budget: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 focus:border-[#D6A64F] focus:outline-none cursor-pointer"
                >
                  <option value="">Select Budget</option>
                  <option value="rent">For Rent (Monthly)</option>
                  <option value="under-1.5cr">Under ₹1.5 Cr</option>
                  <option value="1.5cr-2.5cr">₹1.5 Cr - ₹2.5 Cr</option>
                  <option value="above-2.5cr">Above ₹2.5 Cr</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Building2 className="w-4 h-4 text-gray-900" />
                  <span>Property Type</span>
                </p>
                <div className="space-y-2">
                  {officeTypes.map((type) => (
                    <label
                      key={type}
                      onClick={() => toggleOption('propertyType', type)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="officePropertyType"
                        checked={filters.propertyType === type}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.propertyType === type
                            ? 'font-semibold text-gray-950'
                            : ''
                        }
                      >
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Furnishing */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Sofa className="w-4 h-4 text-gray-900" />
                  <span>Furnishing</span>
                </p>
                <div className="space-y-2">
                  {furnishingOptions.map((item) => (
                    <label
                      key={item}
                      onClick={() => toggleOption('furnishing', item)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="officeFurnishing"
                        checked={filters.furnishing === item}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.furnishing === item
                            ? 'font-semibold text-gray-950'
                            : ''
                        }
                      >
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Area (Sq. Ft.) */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Maximize2 className="w-4 h-4 text-gray-900" />
                  <span>Area (Sq. Ft.)</span>
                </p>
                <div className="space-y-2">
                  {areaRanges.map((range) => (
                    <label
                      key={range.value}
                      onClick={() => toggleOption('areaRange', range.value)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="officeAreaRange"
                        checked={filters.areaRange === range.value}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.areaRange === range.value
                            ? 'font-semibold text-gray-950'
                            : ''
                        }
                      >
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Filter + Apply Filters Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f242d] hover:bg-gray-900 text-white font-semibold text-xs sm:text-sm py-2.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filter</span>
                </button>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white font-semibold text-xs sm:text-sm py-3 shadow-md transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Apply Filters</span>
                </button>
              </div>
            </form>
          </aside>

          {/* Right Side: Count + Sort Dropdown + 3-Column Office Grid (9 cols) */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedOffices.length} of {filteredOffices.length} Office Spaces
              </p>

              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-gray-600">Sort By:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => {
                    setFilters((prev) => ({ ...prev, sortBy: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 focus:border-[#D6A64F] focus:outline-none cursor-pointer shadow-2xs"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {paginatedOffices.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No office spaces match your selected filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-full bg-[#D6A64F] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedOffices.map((office) => {
                  const isFav = favourites.includes(office.id);

                  return (
                    <div
                      key={office.id}
                      className="group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      {/* Image Box */}
                      <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={office.image}
                          alt={office.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top-Left Badge */}
                        <span className="absolute top-3 left-3 rounded-lg bg-[#D6A64F] text-white text-[11px] font-bold px-2.5 py-1 shadow-xs">
                          {office.purpose}
                        </span>

                        {/* Top-Right Heart */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavourite(e, office.id)}
                          aria-label="Save Office Space"
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 border border-white/50 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFav ? 'fill-red-500 text-red-500' : 'text-white'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Details */}
                      <div className="pt-3.5 pb-1 px-1.5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-extrabold text-gray-950 group-hover:text-[#C5953E] transition-colors line-clamp-1">
                            {office.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                            <span>{office.location}</span>
                          </div>

                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {office.priceText}
                            </span>
                            {office.unit && (
                              <span className="text-xs font-bold text-[#C5953E]">
                                {office.unit}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between gap-2 text-xs font-medium text-gray-600 mb-3.5">
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {office.areaText}
                            </span>
                            <span className="text-gray-300">|</span>
                            <span className="inline-flex items-center gap-1">
                              <Sofa className="w-3.5 h-3.5 text-gray-700" />
                              {office.furnishing}
                            </span>
                          </div>

                          <Link
                            to={`/property/${office.id}`}
                            className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1f242d] hover:bg-[#D6A64F] text-white text-xs font-semibold py-2.5 transition-colors"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {filteredOffices.length > 0 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 h-9 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        currentPage === pageNum
                          ? 'bg-[#1f242d] text-white'
                          : 'bg-white border border-gray-200 text-gray-800 hover:border-[#D6A64F]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  aria-label="Next Page"
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 text-gray-800 hover:border-[#D6A64F] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Banner 1: Why Choose Our Office Spaces? */}
        <div className="mt-12 rounded-3xl bg-[#F3ECE2] border border-amber-900/10 overflow-hidden shadow-xs grid grid-cols-1 xl:grid-cols-12 items-stretch">
          {/* Left Tower Image + Intro */}
          <div className="xl:col-span-5 flex flex-col sm:flex-row items-center gap-5 px-6 py-7 sm:px-8">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
              alt="Commercial Building"
              className="w-28 h-36 sm:w-32 sm:h-40 object-cover rounded-2xl shadow-sm shrink-0"
            />
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight leading-snug">
                Why Choose Our <br />
                Office Spaces?
              </h2>
              <p className="mt-1.5 text-xs text-gray-700 leading-relaxed">
                The best commercial properties with unmatched benefits.
              </p>
              <Link
                to="/about"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs font-semibold px-4 py-2 shadow-xs transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 4 Highlights with Dividers */}
          <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-amber-950/15 py-4 px-2">
            {highlights.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center justify-center text-center px-3 py-4"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-900 mb-2">
                    <IconComp className="w-6 h-6 stroke-[2]" />
                  </div>
                  <p className="text-xs font-bold text-gray-900 whitespace-pre-line leading-snug">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Banner 2: Find the Perfect Office Space */}
        <div className="mt-6 relative rounded-3xl bg-[#181818] text-white overflow-hidden shadow-lg flex flex-col md:flex-row items-stretch justify-between">
          {/* Left Office Interior Photo */}
          <div className="w-full md:w-72 lg:w-80 h-44 md:h-auto shrink-0 relative">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
              alt="Modern Conference Office"
              className="w-full h-full object-cover"
            />
            <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#181818]" />
          </div>

          {/* Center Copy + Right Contact Us CTA */}
          <div className="flex-1 px-6 py-7 sm:px-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Find the Perfect Office Space
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-white/75">
                Get the best commercial spaces for your business.
              </p>
            </div>

            <Link
              to="/contact"
              className="self-start sm:self-auto inline-flex items-center gap-2.5 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md transition-colors shrink-0"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeSpacesPage;