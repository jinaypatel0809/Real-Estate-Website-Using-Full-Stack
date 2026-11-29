import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Home, IndianRupee, ArrowLeftRight, Search, ChevronDown } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    budget: '',
    purpose: 'both',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (filters.location) params.append('location', filters.location);
    if (filters.propertyType) params.append('type', filters.propertyType);
    if (filters.budget) params.append('budget', filters.budget);
    if (filters.purpose && filters.purpose !== 'both') params.append('purpose', filters.purpose);

    navigate(`/properties?${params.toString()}`);
  };

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
      {/* Background Luxury Villa Image */}
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
        alt="Modern Luxury Dream Home"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Left-to-Right Dark Gradient Overlay for Crisp Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0e1116]/95 via-[#0e1116]/75 to-[#0e1116]/15" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-white/90 mb-4">
            REAL ESTATE SOLUTIONS
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold text-white leading-[1.08] tracking-tight">
            Find Your <br />
            <span className="text-[#E3B35C]">Dream</span> Home
          </h1>

          <p className="mt-5 text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
            Discover the best properties in your favourite location with trusted &amp; verified listings.
          </p>
        </div>

        {/* White Pill Search Filter Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-10 bg-white rounded-3xl lg:rounded-full p-3 lg:pl-7 lg:pr-3 shadow-2xl max-w-4xl flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-0"
        >
          {/* 1. Location */}
          <div className="flex-1 flex items-center gap-3 px-3 py-2 lg:py-1 lg:border-r border-gray-200">
            <MapPin className="w-5 h-5 text-gray-900 shrink-0 stroke-[2.2]" />
            <div className="flex flex-col w-full">
              <label className="text-xs font-bold text-gray-900 leading-tight">
                Location
              </label>
              <div className="relative flex items-center">
                <select
                  name="location"
                  value={filters.location}
                  onChange={handleChange}
                  className="w-full appearance-none bg-transparent text-xs text-gray-500 font-medium focus:outline-none pr-5 pt-0.5 cursor-pointer"
                >
                  <option value="">Select Location</option>
                  <option value="ahmedabad">Ahmedabad</option>
                  <option value="surat">Surat</option>
                  <option value="vadodara">Vadodara</option>
                  <option value="rajkot">Rajkot</option>
                  <option value="gandhinagar">Gandhinagar</option>
                  <option value="mumbai">Mumbai</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500 pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* 2. Property Type */}
          <div className="flex-1 flex items-center gap-3 px-3 py-2 lg:py-1 lg:border-r border-gray-200">
            <Home className="w-5 h-5 text-gray-900 shrink-0 stroke-[2.2]" />
            <div className="flex flex-col w-full">
              <label className="text-xs font-bold text-gray-900 leading-tight">
                Property Type
              </label>
              <div className="relative flex items-center">
                <select
                  name="propertyType"
                  value={filters.propertyType}
                  onChange={handleChange}
                  className="w-full appearance-none bg-transparent text-xs text-gray-500 font-medium focus:outline-none pr-5 pt-0.5 cursor-pointer"
                >
                  <option value="">Any Type</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="apartments">Apartments</option>
                  <option value="villas">Villas</option>
                  <option value="independent-houses">Independent Houses</option>
                  <option value="plots-land">Plots &amp; Land</option>
                  <option value="office-spaces">Office Spaces</option>
                  <option value="new-projects">New Projects</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500 pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* 3. Budget */}
          <div className="flex-1 flex items-center gap-3 px-3 py-2 lg:py-1 lg:border-r border-gray-200">
            <IndianRupee className="w-5 h-5 text-gray-900 shrink-0 stroke-[2.2]" />
            <div className="flex flex-col w-full">
              <label className="text-xs font-bold text-gray-900 leading-tight">
                Budget
              </label>
              <div className="relative flex items-center">
                <select
                  name="budget"
                  value={filters.budget}
                  onChange={handleChange}
                  className="w-full appearance-none bg-transparent text-xs text-gray-500 font-medium focus:outline-none pr-5 pt-0.5 cursor-pointer"
                >
                  <option value="">Any Budget</option>
                  <option value="under-50l">Under ₹50 Lakh</option>
                  <option value="50l-1cr">₹50 Lakh - ₹1 Cr</option>
                  <option value="1cr-3cr">₹1 Cr - ₹3 Cr</option>
                  <option value="above-3cr">Above ₹3 Cr</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500 pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* 4. Buy / Rent */}
          <div className="flex-1 flex items-center gap-3 px-3 py-2 lg:py-1">
            <ArrowLeftRight className="w-5 h-5 text-gray-900 shrink-0 stroke-[2.2]" />
            <div className="flex flex-col w-full">
              <label className="text-xs font-bold text-gray-900 leading-tight">
                Buy / Rent
              </label>
              <div className="relative flex items-center">
                <select
                  name="purpose"
                  value={filters.purpose}
                  onChange={handleChange}
                  className="w-full appearance-none bg-transparent text-xs text-gray-500 font-medium focus:outline-none pr-5 pt-0.5 cursor-pointer"
                >
                  <option value="both">Both</option>
                  <option value="buy">Buy</option>
                  <option value="rent">Rent</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500 pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* Search CTA Button */}
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-[#D6A64F] hover:bg-[#c5953e] text-white font-semibold text-sm px-8 py-3.5 rounded-2xl lg:rounded-full shadow-md transition-all duration-200 cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span>Search</span>
          </button>
        </form>

        {/* Bottom Left Scroll Down Indicator */}
        <button
          type="button"
          onClick={handleScrollDown}
          className="mt-14 inline-flex items-center gap-3 text-white/85 hover:text-[#E3B35C] transition-colors cursor-pointer group"
        >
          <span className="w-5 h-8 rounded-full border-2 border-white/75 group-hover:border-[#E3B35C] flex justify-center pt-1.5">
            <span className="w-1 h-1.5 rounded-full bg-white group-hover:bg-[#E3B35C] animate-bounce" />
          </span>
          <span className="text-xs font-medium tracking-wide">Scroll Down</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;