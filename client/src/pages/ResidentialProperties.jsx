import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  SlidersHorizontal,
  MapPin,
  IndianRupee,
  BedDouble,
  Sofa,
  ArrowUpDown,
  Search,
  LayoutGrid,
  List,
  Heart,
  Bath,
  Maximize2,
  ArrowRight,
  ChevronsRight,
} from 'lucide-react';

const residentialPropertiesList = [
  {
    id: 201,
    title: 'Modern 3 BHK Apartment',
    location: 'Ahmedabad',
    priceValue: 8500000,
    priceText: '₹ 85,00,000',
    purpose: 'For Sale',
    propertyType: 'Apartment',
    bhk: 3,
    baths: 3,
    area: '1,350 Sq.Ft.',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 202,
    title: 'Luxury 2 BHK Flat',
    location: 'Gandhinagar',
    priceValue: 6500000,
    priceText: '₹ 65,00,000',
    purpose: 'For Sale',
    propertyType: 'Apartment',
    bhk: 2,
    baths: 2,
    area: '1,100 Sq.Ft.',
    furnishing: 'Semi-Furnished',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 203,
    title: 'Spacious 4 BHK Villa',
    location: 'Surat',
    priceValue: 45000,
    priceText: '₹ 45,000',
    unit: '/ Month',
    purpose: 'For Rent',
    propertyType: 'Villa',
    bhk: 4,
    baths: 4,
    area: '2,500 Sq.Ft.',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 204,
    title: 'Elegant 2 BHK Apartment',
    location: 'Vadodara',
    priceValue: 4800000,
    priceText: '₹ 48,00,000',
    purpose: 'For Sale',
    propertyType: 'Apartment',
    bhk: 2,
    baths: 2,
    area: '950 Sq.Ft.',
    furnishing: 'Unfurnished',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 205,
    title: 'Independent House',
    location: 'Ahmedabad',
    priceValue: 12500000,
    priceText: '₹ 1,25,00,000',
    purpose: 'For Sale',
    propertyType: 'Independent House',
    bhk: 3,
    baths: 3,
    area: '1,800 Sq.Ft.',
    furnishing: 'Semi-Furnished',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 206,
    title: 'Beautiful 3 BHK Flat',
    location: 'Mumbai',
    priceValue: 55000,
    priceText: '₹ 55,000',
    unit: '/ Month',
    purpose: 'For Rent',
    propertyType: 'Apartment',
    bhk: 3,
    baths: 3,
    area: '1,400 Sq.Ft.',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 207,
    title: 'Premium Villa',
    location: 'Gandhinagar',
    priceValue: 25000000,
    priceText: '₹ 2,50,00,000',
    purpose: 'For Sale',
    propertyType: 'Villa',
    bhk: 5,
    baths: 5,
    area: '3,500 Sq.Ft.',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 208,
    title: '2 BHK Apartment',
    location: 'Surat',
    priceValue: 4200000,
    priceText: '₹ 42,00,000',
    purpose: 'For Sale',
    propertyType: 'Apartment',
    bhk: 2,
    baths: 2,
    area: '850 Sq.Ft.',
    furnishing: 'Semi-Furnished',
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 209,
    title: 'Luxury Bungalow',
    location: 'Ahmedabad',
    priceValue: 32000000,
    priceText: '₹ 3,20,00,000',
    purpose: 'For Sale',
    propertyType: 'Independent House',
    bhk: 4,
    baths: 4,
    area: '4,000 Sq.Ft.',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 210,
    title: '1 BHK Compact Studio',
    location: 'Vadodara',
    priceValue: 2800000,
    priceText: '₹ 28,00,000',
    purpose: 'For Sale',
    propertyType: 'Apartment',
    bhk: 1,
    baths: 1,
    area: '620 Sq.Ft.',
    furnishing: 'Unfurnished',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 211,
    title: 'Residential Open Plot',
    location: 'Gandhinagar',
    priceValue: 5500000,
    priceText: '₹ 55,00,000',
    purpose: 'For Sale',
    propertyType: 'Plot',
    bhk: 1,
    baths: 1,
    area: '2,200 Sq.Ft.',
    furnishing: 'Unfurnished',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 212,
    title: 'Duplex Penthouse Suite',
    location: 'Mumbai',
    priceValue: 41000000,
    priceText: '₹ 4,10,00,000',
    purpose: 'For Sale',
    propertyType: 'Others',
    bhk: 4,
    baths: 4,
    area: '3,100 Sq.Ft.',
    furnishing: 'Furnished',
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=80',
  },
];

const propertyTypes = ['Apartment', 'Villa', 'Independent House', 'Plot', 'Others'];
const bedroomOptions = [
  { label: '1 BHK', value: '1' },
  { label: '2 BHK', value: '2' },
  { label: '3 BHK', value: '3' },
  { label: '4+ BHK', value: '4+' },
];
const furnishingOptions = ['Furnished', 'Semi-Furnished', 'Unfurnished'];

const ResidentialProperties = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    propertyType: '',
    bedrooms: '',
    furnishing: '',
    sortBy: 'newest',
  });

  const [viewMode, setViewMode] = useState('grid');
  const [favourites, setFavourites] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Immediate filter update helper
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
      bedrooms: '',
      furnishing: '',
      sortBy: 'newest',
    });
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    let list = [...residentialPropertiesList];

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

    if (filters.bedrooms) {
      if (filters.bedrooms === '4+') {
        list = list.filter((item) => item.bhk >= 4);
      } else {
        list = list.filter((item) => item.bhk === Number(filters.bedrooms));
      }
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
      } else if (filters.budget === 'under-60l') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue < 6000000
        );
      } else if (filters.budget === '60l-1.5cr') {
        list = list.filter(
          (item) =>
            item.purpose === 'For Sale' &&
            item.priceValue >= 6000000 &&
            item.priceValue <= 15000000
        );
      } else if (filters.budget === 'above-1.5cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue > 15000000
        );
      }
    }

    if (filters.sortBy === 'price-low') {
      list.sort((a, b) => a.priceValue - b.priceValue);
    } else if (filters.sortBy === 'price-high') {
      list.sort((a, b) => b.priceValue - a.priceValue);
    } else {
      list.sort((a, b) => b.id - a.id);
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
      <section className="relative w-full h-56 sm:h-64 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
          alt="Residential Properties Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/75 to-[#11141a]/45" />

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
            <span className="text-[#E3B35C] font-medium">Residential</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Residential <span className="text-[#E3B35C]">Properties</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-white/80">
            Find the perfect home for you and your family
          </p>
        </div>
      </section>

      {/* Main Content Area: Left Filter Sidebar + Right Listings */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Filter Properties */}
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
                  <option value="Gandhinagar">Gandhinagar</option>
                  <option value="Surat">Surat</option>
                  <option value="Vadodara">Vadodara</option>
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
                  <option value="under-60l">Under ₹60 Lakh</option>
                  <option value="60l-1.5cr">₹60 Lakh - ₹1.5 Cr</option>
                  <option value="above-1.5cr">Above ₹1.5 Cr</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Home className="w-4 h-4 text-gray-800" />
                  <span>Property Type</span>
                </p>
                <div className="space-y-2">
                  {propertyTypes.map((type) => (
                    <label
                      key={type}
                      onClick={() => updateFilter('propertyType', type)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="propertyType"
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

              {/* Bedrooms */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <BedDouble className="w-4 h-4 text-gray-800" />
                  <span>Bedrooms</span>
                </p>
                <div className="space-y-2">
                  {bedroomOptions.map((opt) => (
                    <label
                      key={opt.value}
                      onClick={() => updateFilter('bedrooms', opt.value)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="bedrooms"
                        checked={filters.bedrooms === opt.value}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.bedrooms === opt.value
                            ? 'font-semibold text-gray-950'
                            : ''
                        }
                      >
                        {opt.label}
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
                        name="furnishing"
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

              {/* Apply Filters Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white font-semibold text-sm py-3 shadow-md transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Apply Filters</span>
              </button>
            </form>
          </aside>

          {/* Right Side: Toolbar + Property Cards */}
          <div className="lg:col-span-9">
            {/* Top Count & Grid/List Toggle Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedProperties.length} of {filteredProperties.length} Properties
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

            {/* Cards Container */}
            {paginatedProperties.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No residential properties match your selected filters.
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

                        <span className="absolute top-3 left-3 rounded-lg bg-[#D6A64F] text-white text-[11px] font-bold px-2.5 py-1 shadow-xs">
                          {property.purpose}
                        </span>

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
                          <h3 className="text-base font-extrabold text-gray-950 group-hover:text-[#C5953E] transition-colors">
                            {property.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-800 shrink-0" />
                            <span>{property.location}</span>
                          </div>

                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {property.priceText}
                            </span>
                            {property.unit && (
                              <span className="text-xs font-semibold text-gray-700">
                                {property.unit}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between text-xs font-medium text-gray-600 mb-3.5">
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5 text-gray-700" />
                              {property.bhk} BHK
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Bath className="w-3.5 h-3.5 text-gray-700" />
                              {property.baths} Bath
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {property.area}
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

                <button
                  type="button"
                  onClick={() => setCurrentPage(totalPages)}
                  aria-label="Last Page"
                  className="w-9 h-9 rounded-lg bg-white border border-gray-200 text-gray-800 hover:border-[#D6A64F] flex items-center justify-center cursor-pointer"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom CTA Strip */}
      <section className="relative w-full bg-[#181818] text-white overflow-hidden border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#D6A64F]/15 border border-[#D6A64F]/40 flex items-center justify-center shrink-0">
              <Home className="w-6 h-6 text-[#E3B35C]" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Can&apos;t Find Your Dream Home?
              </h2>
              <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                Let us help you find the perfect property.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md transition-colors shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ResidentialProperties;