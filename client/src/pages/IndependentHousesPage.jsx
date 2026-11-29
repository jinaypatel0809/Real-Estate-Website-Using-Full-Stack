import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  MapPin,
  IndianRupee,
  BedDouble,
  Compass,
  Star,
  RotateCcw,
  Search,
  Heart,
  Bath,
  Maximize2,
  ArrowRight,
} from 'lucide-react';

const independentHousesList = [
  {
    id: 601,
    title: 'Luxury Independent House',
    location: 'Ahmedabad',
    priceValue: 25000000,
    priceText: '₹ 2,50,00,000',
    purpose: 'For Sale',
    bhk: 4,
    baths: 4,
    area: '3,500 Sq.Ft.',
    facing: 'East Facing',
    amenities: ['Garden', 'Parking', 'Balcony', 'Power Backup', 'Swimming Pool'],
    popularScore: 99,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 602,
    title: 'Elegant Bungalow',
    location: 'Gandhinagar',
    priceValue: 18000000,
    priceText: '₹ 1,80,00,000',
    purpose: 'For Sale',
    bhk: 3,
    baths: 3,
    area: '2,800 Sq.Ft.',
    facing: 'North Facing',
    amenities: ['Garden', 'Parking', 'Balcony', 'Power Backup'],
    popularScore: 96,
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 603,
    title: 'Premium House',
    location: 'Surat',
    priceValue: 19500000,
    priceText: '₹ 1,95,00,000',
    purpose: 'For Sale',
    bhk: 4,
    baths: 3,
    area: '3,200 Sq.Ft.',
    facing: 'East Facing',
    amenities: ['Garden', 'Parking', 'Balcony', 'Power Backup'],
    popularScore: 94,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 604,
    title: 'Modern Independent House',
    location: 'Vadodara',
    priceValue: 17000000,
    priceText: '₹ 1,70,00,000',
    purpose: 'For Sale',
    bhk: 3,
    baths: 3,
    area: '2,500 Sq.Ft.',
    facing: 'West Facing',
    amenities: ['Parking', 'Balcony', 'Power Backup'],
    popularScore: 91,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 605,
    title: 'Spacious House',
    location: 'Ahmedabad',
    priceValue: 32000000,
    priceText: '₹ 3,20,00,000',
    purpose: 'For Sale',
    bhk: 5,
    baths: 5,
    area: '4,000 Sq.Ft.',
    facing: 'North Facing',
    amenities: ['Garden', 'Parking', 'Balcony', 'Power Backup', 'Swimming Pool'],
    popularScore: 98,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 606,
    title: 'Beautiful House',
    location: 'Rajkot',
    priceValue: 14000000,
    priceText: '₹ 1,40,00,000',
    purpose: 'For Sale',
    bhk: 3,
    baths: 2,
    area: '2,200 Sq.Ft.',
    facing: 'South Facing',
    amenities: ['Garden', 'Parking', 'Balcony'],
    popularScore: 89,
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 607,
    title: 'Cozy 2 BHK Row House',
    location: 'Surat',
    priceValue: 9500000,
    priceText: '₹ 95,00,000',
    purpose: 'For Sale',
    bhk: 2,
    baths: 2,
    area: '1,550 Sq.Ft.',
    facing: 'East Facing',
    amenities: ['Parking', 'Balcony', 'Power Backup'],
    popularScore: 87,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 608,
    title: 'Compact 1 BHK Cottage Home',
    location: 'Vadodara',
    priceValue: 6200000,
    priceText: '₹ 62,00,000',
    purpose: 'For Sale',
    bhk: 1,
    baths: 1,
    area: '980 Sq.Ft.',
    facing: 'North Facing',
    amenities: ['Garden', 'Parking'],
    popularScore: 84,
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 609,
    title: 'Royal Courtyard Bungalow',
    location: 'Gandhinagar',
    priceValue: 28500000,
    priceText: '₹ 2,85,00,000',
    purpose: 'For Sale',
    bhk: 4,
    baths: 4,
    area: '3,750 Sq.Ft.',
    facing: 'East Facing',
    amenities: ['Garden', 'Parking', 'Balcony', 'Power Backup', 'Swimming Pool'],
    popularScore: 95,
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=80',
  },
];

const bhkOptions = [
  { label: '1 BHK', value: '1' },
  { label: '2 BHK', value: '2' },
  { label: '3 BHK', value: '3' },
  { label: '4 BHK+', value: '4+' },
];

const facingOptions = [
  'East Facing',
  'West Facing',
  'North Facing',
  'South Facing',
];

const amenityOptions = [
  'Garden',
  'Parking',
  'Balcony',
  'Power Backup',
  'Swimming Pool',
];

const IndependentHousesPage = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    bhk: '',
    facing: '',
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
      bhk: '',
      facing: '',
      amenities: [],
      sortBy: 'popular',
    });
    setCurrentPage(1);
  };

  const filteredHouses = useMemo(() => {
    let list = [...independentHousesList];

    if (filters.location) {
      list = list.filter(
        (item) => item.location.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.bhk) {
      if (filters.bhk === '4+') {
        list = list.filter((item) => item.bhk >= 4);
      } else {
        list = list.filter((item) => item.bhk === Number(filters.bhk));
      }
    }

    if (filters.facing) {
      list = list.filter(
        (item) => item.facing.toLowerCase() === filters.facing.toLowerCase()
      );
    }

    if (filters.amenities.length > 0) {
      list = list.filter((item) =>
        filters.amenities.every((selected) => item.amenities.includes(selected))
      );
    }

    if (filters.budget) {
      if (filters.budget === 'under-1.5cr') {
        list = list.filter((item) => item.priceValue < 15000000);
      } else if (filters.budget === '1.5cr-2.5cr') {
        list = list.filter(
          (item) => item.priceValue >= 15000000 && item.priceValue <= 25000000
        );
      } else if (filters.budget === 'above-2.5cr') {
        list = list.filter((item) => item.priceValue > 25000000);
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

  const totalPages = Math.max(1, Math.ceil(filteredHouses.length / itemsPerPage));
  const paginatedHouses = filteredHouses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-64 sm:h-72 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Independent Houses Banner"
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
            <span className="text-white font-medium">Independent Houses</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
            Independent <br />
            <span className="text-[#E3B35C]">Houses</span>
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/85">
            Spacious &amp; independent homes for a better lifestyle
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Layout: Left Sidebar + Right Independent Houses Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Filter Properties (3 cols) */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <Home className="w-4 h-4 text-[#D6A64F]" />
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
                  <option value="under-1.5cr">Under ₹1.5 Cr</option>
                  <option value="1.5cr-2.5cr">₹1.5 Cr - ₹2.5 Cr</option>
                  <option value="above-2.5cr">Above ₹2.5 Cr</option>
                </select>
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
                        name="houseBhk"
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

              {/* Facing */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Compass className="w-4 h-4 text-gray-900" />
                  <span>Facing</span>
                </p>
                <div className="space-y-2">
                  {facingOptions.map((dir) => (
                    <label
                      key={dir}
                      onClick={() => toggleRadioOption('facing', dir)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="houseFacing"
                        checked={filters.facing === dir}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.facing === dir ? 'font-semibold text-gray-950' : ''
                        }
                      >
                        {dir}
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

          {/* Right Side: Count + Sort Dropdown + 3-Column Houses Grid (9 cols) */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedHouses.length} of {filteredHouses.length} Independent Houses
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

            {paginatedHouses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No independent houses match your selected filters.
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
                {paginatedHouses.map((house) => {
                  const isFav = favourites.includes(house.id);

                  return (
                    <div
                      key={house.id}
                      className="group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      {/* Image Box */}
                      <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={house.image}
                          alt={house.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top-Left For Sale Badge */}
                        <span className="absolute top-3 left-3 rounded-lg bg-[#D6A64F] text-white text-[11px] font-bold px-2.5 py-1 shadow-xs">
                          {house.purpose}
                        </span>

                        {/* Top-Right Heart */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavourite(e, house.id)}
                          aria-label="Save House"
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
                            {house.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                            <span>{house.location}</span>
                          </div>

                          <div className="mt-2">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {house.priceText}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between text-xs font-medium text-gray-600 mb-3.5">
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5 text-gray-700" />
                              {house.bhk} BHK
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Bath className="w-3.5 h-3.5 text-gray-700" />
                              {house.baths} Bath
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {house.area}
                            </span>
                          </div>

                          <Link
                            to={`/property/${house.id}`}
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
            {filteredHouses.length > 0 && (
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

        {/* Bottom Advisory Banner: Find Your Perfect Independent House */}
        <div className="mt-12 relative rounded-3xl bg-[#F2ECE3] border border-amber-900/10 overflow-hidden shadow-xs flex flex-col md:flex-row items-stretch justify-between">
          {/* Left House Photo */}
          <div className="w-full md:w-80 lg:w-96 h-48 md:h-auto shrink-0">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
              alt="Modern Independent House"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Center Copy & CTA Button */}
          <div className="relative z-10 flex-1 px-6 py-7 sm:px-10 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight leading-tight">
              Find Your Perfect <br className="hidden sm:inline" />
              Independent House
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-gray-700 max-w-md leading-relaxed">
              Experience the comfort of your own space with our premium independent houses.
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

          {/* Right Architectural Line Art */}
          <svg
            viewBox="0 0 340 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none select-none hidden lg:block w-80 h-auto self-end opacity-80"
          >
            <path
              d="M115 155V70L220 34L320 70V155M140 155V95H182V155M205 155V86H290V155M115 70H220M220 34V70"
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

export default IndependentHousesPage;