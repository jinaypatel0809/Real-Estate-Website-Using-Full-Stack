import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  MapPin,
  IndianRupee,
  Layers,
  Maximize2,
  Compass,
  RotateCcw,
  Search,
  Heart,
  ArrowRight,
  Check,
  Phone,
  Handshake,
} from 'lucide-react';

const plotsAndLandList = [
  {
    id: 701,
    title: 'Residential Plot',
    location: 'Ahmedabad',
    priceValue: 4500000,
    priceText: '₹ 45,00,000',
    purpose: 'For Sale',
    landType: 'Residential Plot',
    areaValue: 500,
    areaText: '500 Sq.Yd',
    facing: 'East Facing',
    popularScore: 99,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 702,
    title: 'Prime Land',
    location: 'Gandhinagar',
    priceValue: 12000000,
    priceText: '₹ 1,20,00,000',
    purpose: 'For Sale',
    landType: 'Residential Plot',
    areaValue: 1000,
    areaText: '1,000 Sq.Yd',
    facing: 'North Facing',
    popularScore: 96,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 703,
    title: 'Investment Plot',
    location: 'Surat',
    priceValue: 7500000,
    priceText: '₹ 75,00,000',
    purpose: 'For Sale',
    landType: 'Residential Plot',
    areaValue: 750,
    areaText: '750 Sq.Yd',
    facing: 'West Facing',
    popularScore: 94,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 704,
    title: 'Farm House Land',
    location: 'Vadodara',
    priceValue: 25000000,
    priceText: '₹ 2,50,00,000',
    purpose: 'For Sale',
    landType: 'Farm House Land',
    areaValue: 2000,
    areaText: '2,000 Sq.Yd',
    facing: 'South Facing',
    popularScore: 92,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 705,
    title: 'Commercial Land',
    location: 'Rajkot',
    priceValue: 35000000,
    priceText: '₹ 3,50,00,000',
    purpose: 'For Sale',
    landType: 'Commercial Land',
    areaValue: 3000,
    areaText: '3,000 Sq.Yd',
    facing: 'East Facing',
    popularScore: 97,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 706,
    title: 'Plot for Sale',
    location: 'Bharuch',
    priceValue: 6000000,
    priceText: '₹ 60,00,000',
    purpose: 'For Sale',
    landType: 'Residential Plot',
    areaValue: 600,
    areaText: '600 Sq.Yd',
    facing: 'North Facing',
    popularScore: 89,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 707,
    title: 'Fertile Agricultural Tract',
    location: 'Ahmedabad',
    priceValue: 18500000,
    priceText: '₹ 1,85,00,000',
    purpose: 'For Sale',
    landType: 'Agricultural Land',
    areaValue: 2400,
    areaText: '2,400 Sq.Yd',
    facing: 'East Facing',
    popularScore: 88,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 708,
    title: 'GIDC Industrial Land Parcel',
    location: 'Bharuch',
    priceValue: 42000000,
    priceText: '₹ 4,20,00,000',
    purpose: 'For Sale',
    landType: 'Industrial Land',
    areaValue: 3500,
    areaText: '3,500 Sq.Yd',
    facing: 'West Facing',
    popularScore: 91,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 709,
    title: 'Corner NA Residential Plot',
    location: 'Gandhinagar',
    priceValue: 9200000,
    priceText: '₹ 92,00,000',
    purpose: 'For Sale',
    landType: 'Residential Plot',
    areaValue: 850,
    areaText: '850 Sq.Yd',
    facing: 'South Facing',
    popularScore: 93,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
];

const landTypes = [
  'Residential Plot',
  'Commercial Land',
  'Agricultural Land',
  'Farm House Land',
  'Industrial Land',
];

const areaRanges = [
  { label: 'Up to 500 Sq.Yd', value: 'up-to-500' },
  { label: '500 – 1000 Sq.Yd', value: '500-1000' },
  { label: '1000 – 2000 Sq.Yd', value: '1000-2000' },
  { label: 'Above 2000 Sq.Yd', value: 'above-2000' },
];

const facingOptions = [
  'East Facing',
  'West Facing',
  'North Facing',
  'South Facing',
];

const investmentBenefits = [
  'High Appreciation Value',
  'Build Your Dream Property',
  'Peaceful & Green Environment',
  'Best Investment for Future',
];

const PlotsAndLandPage = () => {
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    landType: '',
    areaRange: '',
    facing: '',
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
      landType: '',
      areaRange: '',
      facing: '',
      sortBy: 'popular',
    });
    setCurrentPage(1);
  };

  const filteredPlots = useMemo(() => {
    let list = [...plotsAndLandList];

    if (filters.location) {
      list = list.filter(
        (item) => item.location.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.landType) {
      list = list.filter(
        (item) => item.landType.toLowerCase() === filters.landType.toLowerCase()
      );
    }

    if (filters.areaRange) {
      if (filters.areaRange === 'up-to-500') {
        list = list.filter((item) => item.areaValue <= 500);
      } else if (filters.areaRange === '500-1000') {
        list = list.filter((item) => item.areaValue > 500 && item.areaValue <= 1000);
      } else if (filters.areaRange === '1000-2000') {
        list = list.filter((item) => item.areaValue > 1000 && item.areaValue <= 2000);
      } else if (filters.areaRange === 'above-2000') {
        list = list.filter((item) => item.areaValue > 2000);
      }
    }

    if (filters.facing) {
      list = list.filter(
        (item) => item.facing.toLowerCase() === filters.facing.toLowerCase()
      );
    }

    if (filters.budget) {
      if (filters.budget === 'under-1cr') {
        list = list.filter((item) => item.priceValue < 10000000);
      } else if (filters.budget === '1cr-3cr') {
        list = list.filter(
          (item) => item.priceValue >= 10000000 && item.priceValue <= 30000000
        );
      } else if (filters.budget === 'above-3cr') {
        list = list.filter((item) => item.priceValue > 30000000);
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

  const totalPages = Math.max(1, Math.ceil(filteredPlots.length / itemsPerPage));
  const paginatedPlots = filteredPlots.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-60 sm:h-68 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80"
          alt="Plots and Land Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/70 to-[#11141a]/30" />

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
            <span className="text-white font-medium">Plots &amp; Land</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Plots &amp; <span className="text-[#E3B35C]">Land</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85">
            Invest in land, build your future
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Layout: Left Sidebar + Right Plots Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar: Filter Properties (3 cols) */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
              <Layers className="w-4 h-4 text-[#D6A64F]" />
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
                  <option value="Bharuch">Bharuch</option>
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
                  <option value="under-1cr">Under ₹1 Cr</option>
                  <option value="1cr-3cr">₹1 Cr - ₹3 Cr</option>
                  <option value="above-3cr">Above ₹3 Cr</option>
                </select>
              </div>

              {/* Land Type */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Layers className="w-4 h-4 text-gray-900" />
                  <span>Land Type</span>
                </p>
                <div className="space-y-2">
                  {landTypes.map((type) => (
                    <label
                      key={type}
                      onClick={() => toggleOption('landType', type)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="plotLandType"
                        checked={filters.landType === type}
                        onChange={() => {}}
                        className="accent-[#D6A64F] w-4 h-4 cursor-pointer"
                      />
                      <span
                        className={
                          filters.landType === type ? 'font-semibold text-gray-950' : ''
                        }
                      >
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Area (Sq. Yards) */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-gray-900 mb-2.5">
                  <Maximize2 className="w-4 h-4 text-gray-900" />
                  <span>Area (Sq. Yards)</span>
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
                        name="plotAreaRange"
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
                      onClick={() => toggleOption('facing', dir)}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer select-none"
                    >
                      <input
                        type="radio"
                        name="plotFacing"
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

          {/* Right Side: Count + Sort Dropdown + 3-Column Plots Grid (9 cols) */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm font-semibold text-gray-800">
                Showing {paginatedPlots.length} of {filteredPlots.length} Plots &amp; Land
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

            {paginatedPlots.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <p className="text-gray-700 font-semibold mb-3">
                  No plots or land match your selected filters.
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
                {paginatedPlots.map((plot) => {
                  const isFav = favourites.includes(plot.id);

                  return (
                    <div
                      key={plot.id}
                      className="group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      {/* Image Box */}
                      <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={plot.image}
                          alt={plot.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top-Left For Sale Badge */}
                        <span className="absolute top-3 left-3 rounded-lg bg-[#D6A64F] text-white text-[11px] font-bold px-2.5 py-1 shadow-xs">
                          {plot.purpose}
                        </span>

                        {/* Top-Right Heart */}
                        <button
                          type="button"
                          onClick={(e) => toggleFavourite(e, plot.id)}
                          aria-label="Save Plot"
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
                            {plot.title}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                            <span>{plot.location}</span>
                          </div>

                          <div className="mt-2">
                            <span className="text-base sm:text-lg font-extrabold text-[#C5953E]">
                              {plot.priceText}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between gap-2 text-xs font-medium text-gray-600 mb-3.5">
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-gray-700" />
                              {plot.areaText}
                            </span>
                            <span className="text-gray-300">|</span>
                            <span className="inline-flex items-center gap-1">
                              <Compass className="w-3.5 h-3.5 text-gray-700" />
                              {plot.facing}
                            </span>
                          </div>

                          <Link
                            to={`/property/${plot.id}`}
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
            {filteredPlots.length > 0 && (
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

        {/* Bottom Banner 1: Why Invest in Plots & Land? */}
        <div className="mt-12 rounded-3xl bg-[#F3ECE2] border border-amber-900/10 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
          {/* Left Checklist Column */}
          <div className="lg:col-span-5 px-6 py-8 sm:px-9 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight mb-4">
              Why Invest in Plots &amp; Land?
            </h2>

            <ul className="space-y-2.5">
              {investmentBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-gray-800"
                >
                  <span className="w-5 h-5 rounded-md bg-[#D6A64F] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Plot Photo with Map Pin */}
          <div className="lg:col-span-7 relative min-h-[210px] sm:min-h-[240px] bg-emerald-950/10">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
              alt="Land Investment Parcel"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F3ECE2]/60 via-transparent to-transparent lg:hidden" />

            {/* Center Location Pin Badge */}
            <div className="absolute right-1/3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-[#D6A64F]">
              <Home className="w-5 h-5 text-[#1f242d] fill-[#1f242d]" />
            </div>
          </div>
        </div>

        {/* Bottom Banner 2: Dark Expert Assistance Strip */}
        <div className="mt-6 relative rounded-3xl bg-[#181818] text-white overflow-hidden shadow-lg">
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

          <div className="relative z-10 px-6 py-7 sm:px-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D6A64F]/15 border border-[#D6A64F]/40 flex items-center justify-center shrink-0">
                <Handshake className="w-6 h-6 text-[#E3B35C]" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-5 h-[2px] bg-[#E3B35C]" />
                  <span className="text-xs font-bold text-[#E3B35C]">
                    Need Help?
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Our Property Experts are here to help you!
                </h2>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                  Get the best deals on plots &amp; land.
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md transition-colors shrink-0"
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

export default PlotsAndLandPage;