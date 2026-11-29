import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  SlidersHorizontal,
  MapPin,
  IndianRupee,
  Briefcase,
  Sofa,
  ArrowUpDown,
  Search,
  LayoutGrid,
  List,
  Heart,
  Maximize2,
  Car,
  ArrowRight,
  Phone,
} from 'lucide-react';

const commercialPropertiesList = [
  {
    id: 301,
    title: 'Premium Office Space',
    location: 'Ahmedabad',
    priceValue: 15000000,
    priceText: '₹ 1,50,00,000',
    purpose: 'For Sale',
    propertyType: 'Office Space',
    area: '1,200 Sq.Ft.',
    parking: '2 Parking',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 302,
    title: 'Spacious Showroom',
    location: 'Surat',
    priceValue: 75000,
    priceText: '₹ 75,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Showroom',
    area: '2,000 Sq.Ft.',
    parking: 'Parking',
    furnishing: 'Semi-Furnished',
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 303,
    title: 'Retail Shop',
    location: 'Vadodara',
    priceValue: 25000000,
    priceText: '₹ 2,50,00,000',
    purpose: 'For Sale',
    propertyType: 'Shop / Retail',
    area: '800 Sq.Ft.',
    parking: '1 Parking',
    furnishing: 'Unfurnished',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 304,
    title: 'Office Space for Rent',
    location: 'Gandhinagar',
    priceValue: 60000,
    priceText: '₹ 60,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Office Space',
    area: '1,500 Sq.Ft.',
    parking: 'Parking',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 305,
    title: 'Warehouse Space',
    location: 'Anand',
    priceValue: 32000000,
    priceText: '₹ 3,20,00,000',
    purpose: 'For Sale',
    propertyType: 'Warehouse',
    area: '5,000 Sq.Ft.',
    parking: '2 Parking',
    furnishing: 'Unfurnished',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 306,
    title: 'Commercial Space',
    location: 'Mumbai',
    priceValue: 120000,
    priceText: '₹ 1,20,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Others',
    area: '2,500 Sq.Ft.',
    parking: 'Parking',
    furnishing: 'Semi-Furnished',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 307,
    title: 'Prime Commercial Plot',
    location: 'Ahmedabad',
    priceValue: 45000000,
    priceText: '₹ 4,50,00,000',
    purpose: 'For Sale',
    propertyType: 'Commercial Plot',
    area: '4,200 Sq.Ft.',
    parking: 'Open Parking',
    furnishing: 'Unfurnished',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 308,
    title: 'IT Park Corporate Floor',
    location: 'Gandhinagar',
    priceValue: 185000,
    priceText: '₹ 1,85,000',
    unit: '/Month',
    purpose: 'For Rent',
    propertyType: 'Office Space',
    area: '3,800 Sq.Ft.',
    parking: '4 Parking',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 309,
    title: 'Highway Touch Showroom',
    location: 'Ahmedabad',
    priceValue: 28000000,
    priceText: '₹ 2,80,00,000',
    purpose: 'For Sale',
    propertyType: 'Showroom',
    area: '3,200 Sq.Ft.',
    parking: '3 Parking',
    furnishing: 'Semi-Furnished',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
];

const commercialTypes = [
  'Office Space',
  'Showroom',
  'Shop / Retail',
  'Commercial Plot',
  'Warehouse',
  'Others',
];

const furnishingOptions = ['Furnished', 'Semi-Furnished', 'Unfurnished'];

const CommercialProperties = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    propertyType: '',
    furnishing: '',
    sortBy: 'newest',
  });

  const [viewMode, setViewMode] = useState('grid');
  const [favourites, setFavourites] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const updateFilter = (key, value) => {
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
      sortBy: 'newest',
    });
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    let list = [...commercialPropertiesList];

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

    if (filters.budget) {
      if (filters.budget === 'rent') {
        list = list.filter((item) => item.purpose === 'For Rent');
      } else if (filters.budget === 'under-2cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue < 20000000
        );
      } else if (filters.budget === '2cr-3.5cr') {
        list = list.filter(
          (item) =>
            item.purpose === 'For Sale' &&
            item.priceValue >= 20000000 &&
            item.priceValue <= 35000000
        );
      } else if (filters.budget === 'above-3.5cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue > 35000000
        );
      }
    }

    if (filters.sortBy === 'price-low') {
      list.sort((a, b) => a.priceValue - b.priceValue);
    } else if (filters.sortBy === 'price-high') {
      list.sort((a, b) => b.priceValue - a.priceValue);
    } else {
      list.sort((a, b) => a.id - b.id);
    }

    return list;
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / itemsPerPage));
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Top Hero Banner with Breadcrumb */}
      <section className="relative w-full h-64 sm:h-72 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
          alt="Commercial Properties Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/75 to-[#11141a]/35" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/80 mb-3">
            <Link to="/" className="hover:text-[#E3B35C] flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <Link to="/properties" className="hover:text-[#E3B35C]">
              Properties
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span className="text-[#E3B35C] font-medium">Commercial</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
            Commercial <br />
            <span className="text-[#E3B35C]">Properties</span>
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/80">
            Find the perfect commercial space for your business growth
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Content Area: Left Filter Sidebar + Right Listings */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Filter Properties (3 cols) */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#D6A64F]" />
                <h2 className="text-base font-extrabold text-gray-950">
                  Filter Properties
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-[#C5953E] hover:underline cursor-pointer"
              >
                Reset
              </button>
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
                  <MapPin className="w-4 h-4 text-gray-800" />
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
                  <option value="Surat">Surat</option>
                  <option value="Vadodara">Vadodara</option>
                  <option value="Gandhinagar">Gandhinagar</option>
                  <option value="Anand">Anand</option>
                  <option value="Mumbai">Mumbai</option>
                </select>
              </div>

              {/* Budget Range */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2">
                  <IndianRupee className="w-4 h-4 text-gray-800" />
                  <span>Budget Range</span>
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
                  <option value="under-2cr">Under ₹2 Cr</option>
                  <option value="2cr-3.5cr">₹2 Cr - ₹3.5 Cr</option>
                  <option value="above-3.5cr">Above ₹3.5 Cr</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Briefcase className="w-4 h-4 text-gray-800" />
                  <span>Property Type</span>
                </p>
                <div className="space-y-2">
                  {commercialTypes.map((type) => (
                    <label
                      key={type}
                      onClick={() => updateFilter('propertyType', type)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="commercialPropertyType"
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
                  <Sofa className="w-4 h-4 text-gray-800" />
                  <span>Furnishing</span>
                </p>
                <div className="space-y-2">
                  {furnishingOptions.map((item) => (
                    <label
                      key={item}
                      onClick={() => updateFilter('furnishing', item)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="commercialFurnishing"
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

              {/* Sort By */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2">
                  <ArrowUpDown className="w-4 h-4 text-gray-800" />
                  <span>Sort By</span>
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => {
                    setFilters((prev) => ({ ...prev, sortBy: e.target.value }));
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-gray-700 focus:border-[#D6A64F] focus:outline-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Apply Filters CTA */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white font-semibold text-sm py-3 shadow-md transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Apply Filters</span>
              </button>
            </form>
          </aside>

          {/* Right Side: Toolbar + 3-Column Commercial Cards (9 cols) */}
          <div className="lg:col-span-9">
            {/* Top Count & Grid/List Toggle Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedProperties.length} of {filteredProperties.length} Commercial Properties
              </p>

              <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#1f242d] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#1f242d] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>List</span>
                </button>
              </div>
            </div>

            {/* Cards Container (3 Columns in Grid View) */}
            {paginatedProperties.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No commercial properties match your selected filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-full bg-[#D6A64F] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'flex flex-col gap-5'
                }
              >
                {paginatedProperties.map((property) => {
                  const isFav = favourites.includes(property.id);
                  const isRent = property.purpose === 'For Rent';

                  return (
                    <div
                      key={property.id}
                      className={`group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 ${
                        viewMode === 'list'
                          ? 'flex flex-col sm:flex-row items-stretch gap-5'
                          : 'flex flex-col'
                      }`}
                    >
                      {/* Image Box */}
                      <div
                        className={`relative rounded-xl overflow-hidden bg-gray-100 shrink-0 ${
                          viewMode === 'list'
                            ? 'w-full sm:w-64 h-48 sm:h-auto'
                            : 'h-48 w-full'
                        }`}
                      >
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top-Left Purpose Badge */}
                        <span
                          className={`absolute top-3 left-3 rounded-lg text-white text-[11px] font-bold px-2.5 py-1 shadow-xs ${
                            isRent ? 'bg-[#1f242d]' : 'bg-[#D6A64F]'
                          }`}
                        >
                          {property.purpose}
                        </span>

                        {/* Top-Right Heart Button */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavourite(e, property.id)}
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

                      {/* Card Details */}
                      <div className="pt-3.5 pb-1 px-1.5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-extrabold text-gray-950 group-hover:text-[#C5953E] transition-colors line-clamp-1">
                            {property.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                            <span>{property.location}</span>
                          </div>

                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {property.priceText}
                            </span>
                            {property.unit && (
                              <span className="text-xs font-bold text-[#C5953E]">
                                {property.unit}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between text-xs font-medium text-gray-600 mb-3.5">
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {property.area}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Car className="w-3.5 h-3.5 text-gray-700" />
                              {property.parking}
                            </span>
                          </div>

                          <Link
                            to={`/property/${property.id}`}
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

        {/* Bottom Rounded Dark CTA Card */}
        <div className="mt-12 relative rounded-3xl bg-[#181818] text-white overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
            alt="Commercial Advisory"
            className="hidden md:block absolute right-0 top-0 h-full w-80 lg:w-96 object-cover opacity-50"
          />
          <div className="hidden md:block absolute right-0 top-0 h-full w-80 lg:w-96 bg-gradient-to-r from-[#181818] via-[#181818]/60 to-transparent" />

          <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-7 h-[3px] rounded-full bg-[#E3B35C]" />
                <span className="text-xs sm:text-sm font-semibold text-[#E3B35C]">
                  Need Help?
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Let&apos;s Find the Right Property Together
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/75">
                Our experts are here to assist you with the best options.
              </p>
            </div>

            <Link
              to="/contact"
              className="self-start lg:self-auto lg:mr-48 inline-flex items-center gap-2.5 rounded-full bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 shadow-lg transition-colors shrink-0"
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

export default CommercialProperties;