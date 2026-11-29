import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import useProperties from '../hooks/useProperties';
import {
  Home,
  ChevronRight,
  SlidersHorizontal,
  Tag,
  IndianRupee,
  MapPin,
  Maximize2,
  Search,
  RotateCcw,
  Heart,
  BedDouble,
  Bath,
  ArrowRight,
  Phone,
  Check,
} from 'lucide-react';

const propertyTypes = ['House', 'Villa', 'Plot / Land', 'Commercial'];
const possessionOptions = ['Ready to Move', 'Under Construction'];
const areaRanges = [
  { label: 'Up to 500 Sq.Ft.', value: 'up-to-500' },
  { label: '500 – 1000 Sq.Ft.', value: '500-1000' },
  { label: '1000 – 2000 Sq.Ft.', value: '1000-2000' },
  { label: 'Above 2000 Sq.Ft.', value: 'above-2000' },
];

const SellPage = () => {
  const { properties, loading, error } = useProperties('/api/sell-properties');
  const [filters, setFilters] = useState({
    propertyType: '',
    possession: '',
    budget: '',
    location: '',
    areaRange: '',
    sortBy: 'newest',
  });

  const [favourites, setFavourites] = useState([]);
  const [activeSellerId, setActiveSellerId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const toggleCheckboxOption = (key, value) => {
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
      propertyType: '',
      possession: '',
      budget: '',
      location: '',
      areaRange: '',
      sortBy: 'newest',
    });
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    let list = properties.map((property) => {
      const propertyType =
        property.type === 'Independent House' ? 'House' : property.type;
      const areaValue =
        Number.parseFloat(String(property.area || '').replace(/,/g, '')) || 0;
      const propertyFor = String(property.possession || '');
      const possession = propertyFor.includes('Under')
        ? 'Under Construction'
        : propertyFor.includes('Ready')
          ? 'Ready to Move'
          : '';
      return {
        id: property._id,
        title: property.title,
        location: property.location,
        city: property.city,
        priceValue: property.priceNumeric,
        priceText:
          property.priceLabel ||
          `₹ ${Number(property.priceNumeric || 0).toLocaleString('en-IN')}`,
        purpose: 'For Sale',
        propertyType,
        possession,
        isPlot: propertyType === 'Plot / Land',
        isCommercial: propertyType === 'Commercial',
        bhk: property.bedrooms,
        baths: property.bathrooms,
        areaValue,
        areaText: property.area || 'Area not specified',
        sellerPhone: property.ownerPhone,
        newestRank: new Date(property.createdAt || 0).getTime(),
        image: property.image,
      };
    });

    if (filters.propertyType) {
      list = list.filter(
        (item) =>
          item.propertyType.toLowerCase() === filters.propertyType.toLowerCase()
      );
    }

    if (filters.possession) {
      list = list.filter((item) => item.possession === filters.possession);
    }

    if (filters.location) {
      list = list.filter(
        (item) => item.city.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.areaRange) {
      if (filters.areaRange === 'up-to-500') {
        list = list.filter((item) => item.areaValue <= 500);
      } else if (filters.areaRange === '500-1000') {
        list = list.filter((item) => item.areaValue > 500 && item.areaValue <= 1000);
      } else if (filters.areaRange === '1000-2000') {
        list = list.filter(
          (item) => item.areaValue > 1000 && item.areaValue <= 2000
        );
      } else if (filters.areaRange === 'above-2000') {
        list = list.filter((item) => item.areaValue > 2000);
      }
    }

    if (filters.budget) {
      if (filters.budget === 'under-2cr') {
        list = list.filter((item) => item.priceValue < 20000000);
      } else if (filters.budget === '2cr-3.5cr') {
        list = list.filter(
          (item) => item.priceValue >= 20000000 && item.priceValue <= 35000000
        );
      } else if (filters.budget === 'above-3.5cr') {
        list = list.filter((item) => item.priceValue > 35000000);
      }
    }

    if (filters.sortBy === 'price-low') {
      list.sort((a, b) => a.priceValue - b.priceValue);
    } else if (filters.sortBy === 'price-high') {
      list.sort((a, b) => b.priceValue - a.priceValue);
    } else {
      list.sort((a, b) => b.newestRank - a.newestRank);
    }

    return list;
  }, [filters, properties]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / itemsPerPage));
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-60 sm:h-68 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80"
          alt="Sell Property Banner"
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
            <span className="text-white font-medium">Sell</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Sell <span className="text-[#E3B35C]">Property</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85">
            List your property for sale and reach genuine buyers quickly.
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {(loading || error) && (
        <p className={`px-4 py-3 text-center text-sm ${error ? 'text-red-600' : 'text-gray-600'}`}>
          {error || 'Loading approved properties...'}
        </p>
      )}

      {/* Main Content Container */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Seller Banner: List Your Property for Sale */}
        <div className="bg-white rounded-2xl border border-gray-200/80 px-5 py-4 sm:px-7 sm:py-5 mb-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
              <Home className="w-6 h-6 text-[#1f242d]" />
              <span className=" -bottom-1.5 right-0 rounded bg-[#D6A64F] text-white text-[9px] font-extrabold px-1.5 py-0.5 leading-none shadow-2xs">
                Sale
              </span>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-gray-950 tracking-tight">
                List Your Property for Sale
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                Get the best value for your property with our trusted platform.
              </p>
            </div>
          </div>

          <Link
            to="/admin/add-property"
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-5 py-3 shadow-sm transition-colors shrink-0"
          >
            <span>List Property Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Sidebar + Listings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Filter Properties (3 cols) */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <SlidersHorizontal className="w-4 h-4 text-[#D6A64F]" />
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
              {/* Property Type */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Home className="w-4 h-4 text-gray-900 fill-gray-900" />
                  <span>Property Type</span>
                </p>
                <div className="space-y-2">
                  {propertyTypes.map((type) => {
                    const checked = filters.propertyType === type;
                    return (
                      <label
                        key={type}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCheckboxOption('propertyType', type)}
                          className="accent-[#D6A64F] w-4 h-4 rounded cursor-pointer"
                        />
                        <span className={checked ? 'font-semibold text-gray-950' : ''}>
                          {type}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* For Sale (Possession Status) */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Tag className="w-4 h-4 text-gray-900" />
                  <span>For Sale</span>
                </p>
                <div className="space-y-2">
                  {possessionOptions.map((status) => {
                    const checked = filters.possession === status;
                    return (
                      <label
                        key={status}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCheckboxOption('possession', status)}
                          className="accent-[#D6A64F] w-4 h-4 rounded cursor-pointer"
                        />
                        <span className={checked ? 'font-semibold text-gray-950' : ''}>
                          {status}
                        </span>
                      </label>
                    );
                  })}
                </div>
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
                  <option value="">Select Price Range</option>
                  <option value="under-2cr">Under ₹2 Cr</option>
                  <option value="2cr-3.5cr">₹2 Cr - ₹3.5 Cr</option>
                  <option value="above-3.5cr">Above ₹3.5 Cr</option>
                </select>
              </div>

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
                </select>
              </div>

              {/* Area (Sq. Ft.) */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Maximize2 className="w-4 h-4 text-gray-900" />
                  <span>Area (Sq. Ft.)</span>
                </p>
                <div className="space-y-2">
                  {areaRanges.map((range) => {
                    const checked = filters.areaRange === range.value;
                    return (
                      <label
                        key={range.value}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleCheckboxOption('areaRange', range.value)
                          }
                          className="accent-[#D6A64F] w-4 h-4 rounded cursor-pointer"
                        />
                        <span className={checked ? 'font-semibold text-gray-950' : ''}>
                          {range.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Apply Filters + Reset Filter Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f242d] hover:bg-gray-900 text-white font-semibold text-xs sm:text-sm py-3 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Apply Filters</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 font-semibold text-xs sm:text-sm py-2.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filter</span>
                </button>
              </div>
            </form>
          </aside>

          {/* Right Side: Count + Sort Dropdown + 3-Column Properties Grid (9 cols) */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedProperties.length} of {filteredProperties.length}{' '}
                Properties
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
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {paginatedProperties.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No properties match your selected filters.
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
                {paginatedProperties.map((prop) => {
                  const isFav = favourites.includes(prop.id);
                  const showSellerNumber = activeSellerId === prop.id;

                  return (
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

                          {/* Top-Left For Sale Badge */}
                          <span className="absolute top-3 left-3 rounded-lg bg-[#D6A64F] text-white text-[11px] font-bold px-2.5 py-1 shadow-xs">
                            {prop.purpose}
                          </span>

                          {/* Top-Right Heart */}
                          <button
                            type="button"
                            onClick={(e) => toggleFavourite(e, prop.id)}
                            aria-label="Save Property"
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 border border-white/50 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isFav ? 'fill-red-500 text-red-500' : 'text-white'
                              }`}
                            />
                          </button>
                        </div>

                        {/* Title + Location + Specs + Price */}
                        <div className="pt-3.5 px-1.5">
                          <h3 className="text-base font-extrabold text-gray-950 group-hover:text-[#C5953E] transition-colors line-clamp-1">
                            {prop.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                            <span>{prop.location}</span>
                          </div>

                          {/* Specs Row */}
                          {prop.isPlot || prop.isCommercial ? (
                            <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-gray-600">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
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

                          {/* Gold Price */}
                          <div className="mt-2">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {prop.priceText}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Dual Action Buttons: View Details + Contact Seller */}
                      <div className="mt-3.5 pt-3 border-t border-gray-100 px-1 flex items-center gap-2">
                        <Link
                          to={`/property/${prop.id}`}
                          className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 text-[11px] font-bold py-2.5 px-2.5 transition-colors"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            setActiveSellerId((prev) =>
                              prev === prop.id ? null : prop.id
                            )
                          }
                          className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-[#1f242d] hover:bg-[#D6A64F] text-white text-[11px] font-semibold py-2.5 px-2.5 transition-colors cursor-pointer"
                        >
                          <Phone className="w-3 h-3 fill-white" />
                          <span>
                            {showSellerNumber ? prop.sellerPhone : 'Contact Seller'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {filteredProperties.length > 0 && (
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

        {/* Bottom Confidence Banner: Sell with Confidence */}
        <div className="mt-12 relative rounded-3xl bg-[#161616] text-white overflow-hidden shadow-lg flex flex-col lg:flex-row items-stretch justify-between">
          {/* Left Handshake Photo */}
          <div className="w-full lg:w-72 xl:w-80 h-44 lg:h-auto shrink-0 relative">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
              alt="Trusted Real Estate Deal Handshake"
              className="w-full h-full object-cover"
            />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#161616]" />
          </div>

          {/* Subtle Right Skyline */}
          <svg
            viewBox="0 0 340 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none select-none hidden md:block absolute right-44 bottom-0 h-full w-auto opacity-30"
          >
            <path
              d="M20 140V80L45 68V140M60 140V55L92 40V140M108 140V72L138 58V140M152 140V28L182 14L208 28V140M222 140V64L254 50V140"
              stroke="#D6A64F"
              strokeWidth="1.6"
            />
          </svg>

          {/* Center Copy + Right List Property Now CTA */}
          <div className="relative z-10 flex-1 px-6 py-7 sm:px-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-lg bg-[#D6A64F] text-[#161616] flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 stroke-[3]" />
              </span>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Sell with Confidence
                </h2>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                  Trusted platform <span className="text-[#E3B35C] mx-1">♦</span> Genuine buyers{' '}
                  <span className="text-[#E3B35C] mx-1">♦</span> Quick deal
                </p>
              </div>
            </div>

            <Link
              to="/admin/add-property"
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md transition-colors shrink-0"
            >
              <span>List Property Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellPage;