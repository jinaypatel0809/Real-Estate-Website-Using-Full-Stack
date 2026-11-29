import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  SlidersHorizontal,
  MapPin,
  IndianRupee,
  BedDouble,
  Star,
  RotateCcw,
  Search,
  Heart,
  Bath,
  Maximize2,
  ArrowRight,
} from 'lucide-react';

const villasList = [
  {
    id: 501,
    title: 'Luxury Villa',
    location: 'Ahmedabad',
    priceValue: 35000000,
    priceText: '₹ 3,50,00,000',
    purpose: 'For Sale',
    villaType: 'Luxury Villa',
    bhk: 5,
    baths: 4,
    area: '4,500 Sq.Ft.',
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Club House', 'Power Backup'],
    popularScore: 99,
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 502,
    title: 'Premium Villa',
    location: 'Gandhinagar',
    priceValue: 100000,
    priceText: '₹ 1,00,000',
    unit: '/Month',
    purpose: 'For Rent',
    villaType: 'Independent Villa',
    bhk: 4,
    baths: 3,
    area: '3,200 Sq.Ft.',
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Power Backup'],
    popularScore: 96,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 503,
    title: 'Dream Villa',
    location: 'Surat',
    priceValue: 28000000,
    priceText: '₹ 2,80,00,000',
    purpose: 'For Sale',
    villaType: 'Modern Villa',
    bhk: 4,
    baths: 4,
    area: '3,800 Sq.Ft.',
    amenities: ['Garden', 'Parking', 'Club House', 'Power Backup'],
    popularScore: 94,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 504,
    title: 'Modern Villa',
    location: 'Vadodara',
    priceValue: 85000,
    priceText: '₹ 85,000',
    unit: '/Month',
    purpose: 'For Rent',
    villaType: 'Modern Villa',
    bhk: 3,
    baths: 3,
    area: '2,800 Sq.Ft.',
    amenities: ['Garden', 'Parking', 'Power Backup'],
    popularScore: 91,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 505,
    title: 'Royal Villa',
    location: 'Ahmedabad',
    priceValue: 42000000,
    priceText: '₹ 4,20,00,000',
    purpose: 'For Sale',
    villaType: 'Luxury Villa',
    bhk: 5,
    baths: 5,
    area: '5,000 Sq.Ft.',
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Club House', 'Power Backup'],
    popularScore: 97,
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 506,
    title: 'Elegant Villa',
    location: 'Gandhinagar',
    priceValue: 120000,
    priceText: '₹ 1,20,000',
    unit: '/Month',
    purpose: 'For Rent',
    villaType: 'Independent Villa',
    bhk: 4,
    baths: 4,
    area: '3,500 Sq.Ft.',
    amenities: ['Swimming Pool', 'Parking', 'Club House', 'Power Backup'],
    popularScore: 92,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 507,
    title: 'Serene Country Farm House',
    location: 'Ahmedabad',
    priceValue: 38500000,
    priceText: '₹ 3,85,00,000',
    purpose: 'For Sale',
    villaType: 'Farm House',
    bhk: 4,
    baths: 4,
    area: '6,200 Sq.Ft.',
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Power Backup'],
    popularScore: 90,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 508,
    title: 'Palm Crest Modern Villa',
    location: 'Surat',
    priceValue: 95000,
    priceText: '₹ 95,000',
    unit: '/Month',
    purpose: 'For Rent',
    villaType: 'Modern Villa',
    bhk: 3,
    baths: 3,
    area: '3,000 Sq.Ft.',
    amenities: ['Garden', 'Parking', 'Club House'],
    popularScore: 88,
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 509,
    title: 'Heritage Estate Villa',
    location: 'Vadodara',
    priceValue: 47500000,
    priceText: '₹ 4,75,00,000',
    purpose: 'For Sale',
    villaType: 'Independent Villa',
    bhk: 5,
    baths: 5,
    area: '5,400 Sq.Ft.',
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Club House', 'Power Backup'],
    popularScore: 93,
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=80',
  },
];

const villaTypes = ['Luxury Villa', 'Independent Villa', 'Modern Villa', 'Farm House'];
const bhkOptions = [
  { label: '3 BHK', value: '3' },
  { label: '4 BHK', value: '4' },
  { label: '5 BHK+', value: '5+' },
];
const amenityOptions = [
  'Swimming Pool',
  'Garden',
  'Parking',
  'Club House',
  'Power Backup',
];

const VillasPage = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    villaType: '',
    bhk: '',
    amenities: [],
    sortBy: 'popular',
  });

  const [favourites, setFavourites] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const toggleRadioOption = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? '' : value,
    }));
    setCurrentPage(1);
  };

  const toggleAmenity = (amenity) => {
    setFilters((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== amenity)
          : [...prev.amenities, amenity],
      };
    });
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
      villaType: '',
      bhk: '',
      amenities: [],
      sortBy: 'popular',
    });
    setCurrentPage(1);
  };

  const filteredVillas = useMemo(() => {
    let list = [...villasList];

    if (filters.location) {
      list = list.filter(
        (item) => item.location.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.villaType) {
      list = list.filter(
        (item) => item.villaType.toLowerCase() === filters.villaType.toLowerCase()
      );
    }

    if (filters.bhk) {
      if (filters.bhk === '5+') {
        list = list.filter((item) => item.bhk >= 5);
      } else {
        list = list.filter((item) => item.bhk === Number(filters.bhk));
      }
    }

    if (filters.amenities.length > 0) {
      list = list.filter((item) =>
        filters.amenities.every((selected) => item.amenities.includes(selected))
      );
    }

    if (filters.budget) {
      if (filters.budget === 'rent') {
        list = list.filter((item) => item.purpose === 'For Rent');
      } else if (filters.budget === 'under-3cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue < 30000000
        );
      } else if (filters.budget === '3cr-4cr') {
        list = list.filter(
          (item) =>
            item.purpose === 'For Sale' &&
            item.priceValue >= 30000000 &&
            item.priceValue <= 40000000
        );
      } else if (filters.budget === 'above-4cr') {
        list = list.filter(
          (item) => item.purpose === 'For Sale' && item.priceValue > 40000000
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

  const totalPages = Math.max(1, Math.ceil(filteredVillas.length / itemsPerPage));
  const paginatedVillas = filteredVillas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-60 sm:h-68 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80"
          alt="Villas Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/70 to-[#11141a]/35" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/85 mb-3">
            <Link to="/" className="hover:text-[#E3B35C] inline-flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-[#E3B35C]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <Link to="/properties" className="hover:text-[#E3B35C]">
              Properties
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span className="text-white font-medium">Villas</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            V<span className="text-[#E3B35C]">illas</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85">
            Experience luxury living with our premium villas
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Layout: Left Sidebar + Right Villas Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10">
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
                  <option value="under-3cr">Under ₹3 Cr</option>
                  <option value="3cr-4cr">₹3 Cr - ₹4 Cr</option>
                  <option value="above-4cr">Above ₹4 Cr</option>
                </select>
              </div>

              {/* Villa Type */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Home className="w-4 h-4 text-gray-900 fill-gray-900" />
                  <span>Villa Type</span>
                </p>
                <div className="space-y-2">
                  {villaTypes.map((type) => (
                    <label
                      key={type}
                      onClick={() => toggleRadioOption('villaType', type)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="villaType"
                        checked={filters.villaType === type}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.villaType === type ? 'font-semibold text-gray-950' : ''
                        }
                      >
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* BHK */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <BedDouble className="w-4 h-4 text-gray-900" />
                  <span>BHK</span>
                </p>
                <div className="space-y-2">
                  {bhkOptions.map((opt) => (
                    <label
                      key={opt.value}
                      onClick={() => toggleRadioOption('bhk', opt.value)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="villaBhk"
                        checked={filters.bhk === opt.value}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.bhk === opt.value ? 'font-semibold text-gray-950' : ''
                        }
                      >
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amenities (Checkboxes) */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Star className="w-4 h-4 text-gray-900 fill-gray-900" />
                  <span>Amenities</span>
                </p>
                <div className="space-y-2">
                  {amenityOptions.map((amenity) => {
                    const checked = filters.amenities.includes(amenity);
                    return (
                      <label
                        key={amenity}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAmenity(amenity)}
                          className="accent-[#D6A64F] w-4 h-4 rounded cursor-pointer"
                        />
                        <span className={checked ? 'font-semibold text-gray-950' : ''}>
                          {amenity}
                        </span>
                      </label>
                    );
                  })}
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

          {/* Right Side: Count + Sort Dropdown + 3-Column Villas Grid (9 cols) */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedVillas.length} of {filteredVillas.length} Villas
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

            {paginatedVillas.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No villas match your selected filters.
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
                {paginatedVillas.map((villa) => {
                  const isFav = favourites.includes(villa.id);
                  const isRent = villa.purpose === 'For Rent';

                  return (
                    <div
                      key={villa.id}
                      className="group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      {/* Image Box */}
                      <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={villa.image}
                          alt={villa.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top-Left Badge */}
                        <span
                          className={`absolute top-3 left-3 rounded-lg text-white text-[11px] font-bold px-2.5 py-1 shadow-xs ${
                            isRent ? 'bg-[#1f242d]' : 'bg-[#D6A64F]'
                          }`}
                        >
                          {villa.purpose}
                        </span>

                        {/* Top-Right Heart */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavourite(e, villa.id)}
                          aria-label="Save Villa"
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
                            {villa.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                            <span>{villa.location}</span>
                          </div>

                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {villa.priceText}
                            </span>
                            {villa.unit && (
                              <span className="text-xs font-bold text-[#C5953E]">
                                {villa.unit}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between text-xs font-medium text-gray-600 mb-3.5">
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5 text-gray-700" />
                              {villa.bhk} BHK
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Bath className="w-3.5 h-3.5 text-gray-700" />
                              {villa.baths} Bath
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {villa.area}
                            </span>
                          </div>

                          <Link
                            to={`/property/${villa.id}`}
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
            {filteredVillas.length > 0 && (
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

        {/* Bottom Advisory Banner: Live a Luxurious Life */}
        <div className="mt-12 relative rounded-3xl bg-[#F2ECE3] border border-amber-900/10 overflow-hidden shadow-xs flex flex-col md:flex-row items-stretch justify-between">
          {/* Left Poolside Villa Photo */}
          <div className="w-full md:w-80 lg:w-96 h-48 md:h-auto shrink-0">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80"
              alt="Luxury Poolside Villa"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Center Copy & CTA Button */}
          <div className="relative z-10 flex-1 px-6 py-7 sm:px-10 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-6 h-[2.5px] rounded-full bg-[#D6A64F]" />
              <span className="text-xs font-bold text-gray-800">
                Find Your Perfect Villa
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
              Live a Luxurious Life
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-700 max-w-md leading-relaxed">
              Discover premium villas with modern amenities, spacious designs and a peaceful environment.
            </p>

            <div className="mt-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-sm transition-colors"
              >
                <span>Explore More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Villa Line Art */}
          <svg
            viewBox="0 0 340 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none select-none hidden lg:block w-80 h-auto self-end opacity-80"
          >
            <path
              d="M120 155V68L225 32L325 68V155M145 155V95H185V155M210 155V88H295V155M120 68H225M225 32V68"
              stroke="#1f242d"
              strokeWidth="1.6"
            />
            <path
              d="M25 155C25 130 40 112 52 105C44 120 42 138 42 155M52 105C65 112 76 130 76 155"
              stroke="#1f242d"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default VillasPage;