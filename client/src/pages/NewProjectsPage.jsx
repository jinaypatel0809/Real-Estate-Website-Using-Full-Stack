import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Building2,
  MapPin,
  Wallet,
  Search,
  Heart,
  ArrowRight,
  Check,
  Gem,
  ShieldCheck,
  TrendingUp,
  Handshake,
  Crown,
  Leaf,
  Building,
} from 'lucide-react';

const newProjectsList = [
  {
    id: 901,
    title: 'Skyline Heights',
    location: 'Ahmedabad',
    category: 'Residential',
    status: 'Pre-Launch',
    statusStyle: 'gold',
    config: '2, 3, 4 BHK',
    priceRange: '1.2 – 2.8 Cr',
    minPrice: 1.2,
    maxPrice: 2.8,
    reraApproved: true,
    brandMark: 'skyline',
    brandLabel: 'SKYLINE\nHEIGHTS',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 902,
    title: 'Green Valley Residency',
    location: 'Gandhinagar',
    category: 'Residential',
    status: 'Under Construction',
    statusStyle: 'dark',
    config: '2, 3 BHK',
    priceRange: '80 L – 1.5 Cr',
    minPrice: 0.8,
    maxPrice: 1.5,
    reraApproved: true,
    brandMark: 'green',
    brandLabel: 'GREEN\nVALLEY',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 903,
    title: 'The Grand Avenue',
    location: 'Surat',
    category: 'Residential',
    status: 'Upcoming',
    statusStyle: 'gold',
    config: '2, 3, 4 BHK',
    priceRange: '1.1 – 2.5 Cr',
    minPrice: 1.1,
    maxPrice: 2.5,
    reraApproved: true,
    brandMark: 'avenue',
    brandLabel: 'THE GRAND\nAVENUE',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 904,
    title: 'Royal Villas',
    location: 'Vadodara',
    category: 'Residential',
    status: 'Under Construction',
    statusStyle: 'dark',
    config: '3, 4, 5 BHK',
    priceRange: '2.5 – 4 Cr',
    minPrice: 2.5,
    maxPrice: 4.0,
    reraApproved: true,
    brandMark: 'royal',
    brandLabel: 'ROYAL\nVILLAS',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 905,
    title: 'Harmony Park',
    location: 'Rajkot',
    category: 'Residential',
    status: 'Pre-Launch',
    statusStyle: 'gold',
    config: '2, 3 BHK',
    priceRange: '70 L – 1.3 Cr',
    minPrice: 0.7,
    maxPrice: 1.3,
    reraApproved: true,
    brandMark: 'harmony',
    brandLabel: 'HARMONY\nPARK',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 906,
    title: 'Pulse Business Park',
    location: 'Ahmedabad',
    category: 'Commercial',
    status: 'Ongoing',
    statusStyle: 'gold',
    config: 'Office Spaces',
    priceRange: '50 L – 3 Cr',
    minPrice: 0.5,
    maxPrice: 3.0,
    reraApproved: true,
    brandMark: 'pulse',
    brandLabel: 'PULSE\nBUSINESS PARK',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
];

const projectHighlights = [
  {
    icon: Gem,
    title: 'Premium Locations\nin Prime Cities',
  },
  {
    icon: ShieldCheck,
    title: 'RERA Approved\nProjects',
  },
  {
    icon: TrendingUp,
    title: 'High ROI\nInvestment',
  },
  {
    icon: Handshake,
    title: 'Trusted by\nThousands',
  },
];

const NewProjectsPage = () => {
  const [activeTab, setActiveTab] = useState('All Projects');
  const [filters, setFilters] = useState({
    projectType: '',
    location: '',
    budget: '',
  });
  const [favourites, setFavourites] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const toggleFavourite = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleTabSelect = (tab) => {
    setActiveTab(tab);
    setFilters((prev) => ({
      ...prev,
      projectType: tab === 'All Projects' ? '' : tab,
    }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (filters.projectType === 'Residential' || filters.projectType === 'Commercial') {
      setActiveTab(filters.projectType);
    } else if (!filters.projectType) {
      setActiveTab('All Projects');
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const filteredProjects = useMemo(() => {
    let list = [...newProjectsList];

    if (activeTab !== 'All Projects') {
      list = list.filter((item) => item.category === activeTab);
    }

    if (filters.projectType) {
      list = list.filter((item) => item.category === filters.projectType);
    }

    if (filters.location) {
      list = list.filter(
        (item) => item.location.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.budget) {
      if (filters.budget === 'under-1cr') {
        list = list.filter((item) => item.minPrice < 1.0);
      } else if (filters.budget === '1cr-2.5cr') {
        list = list.filter((item) => item.minPrice >= 1.0 && item.minPrice <= 2.5);
      } else if (filters.budget === 'above-2.5cr') {
        list = list.filter((item) => item.maxPrice > 2.5);
      }
    }

    return list;
  }, [activeTab, filters]);

  const renderBrandBadge = (project) => {
    switch (project.brandMark) {
      case 'green':
        return (
          <div className="flex flex-col items-center text-emerald-700 shrink-0">
            <Leaf className="w-4 h-4 fill-emerald-600 text-emerald-700" />
            <span className="text-[8px] font-extrabold tracking-wider text-center whitespace-pre-line leading-tight mt-0.5">
              {project.brandLabel}
            </span>
          </div>
        );
      case 'royal':
        return (
          <div className="flex flex-col items-center text-[#B6842D] shrink-0">
            <Crown className="w-4 h-4 fill-[#D6A64F] text-[#B6842D]" />
            <span className="text-[8px] font-extrabold tracking-wider text-center whitespace-pre-line leading-tight mt-0.5">
              {project.brandLabel}
            </span>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center text-gray-800 shrink-0">
            <Building className="w-4 h-4 text-[#C5953E]" />
            <span className="text-[8px] font-extrabold tracking-wider text-center whitespace-pre-line leading-tight mt-0.5">
              {project.brandLabel}
            </span>
          </div>
        );
    }
  };

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Top Hero Banner with Breadcrumb */}
      <section className="relative w-full h-60 sm:h-68 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80"
          alt="New Projects Banner"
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
            <span className="text-white font-medium">New Projects</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            New <span className="text-[#E3B35C]">Projects</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85">
            Discover premium new real estate projects for a better tomorrow
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Content Container */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Horizontal Filter Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white rounded-2xl border border-gray-200/80 p-3.5 sm:p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center"
        >
          {/* Project Type */}
          <div className="md:col-span-3 flex items-center gap-3 px-3 py-1.5 rounded-xl border border-gray-200/80 bg-white">
            <Building2 className="w-5 h-5 text-gray-900 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-gray-950 leading-tight">
                Project Type
              </p>
              <select
                value={filters.projectType}
                onChange={(e) => {
                  const val = e.target.value;
                  setFilters((prev) => ({ ...prev, projectType: val }));
                  setActiveTab(val ? val : 'All Projects');
                }}
                className="w-full bg-transparent text-xs text-gray-600 focus:outline-none cursor-pointer mt-0.5"
              >
                <option value="">Select Type</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div className="md:col-span-3 flex items-center gap-3 px-3 py-1.5 rounded-xl border border-gray-200/80 bg-white">
            <MapPin className="w-5 h-5 text-gray-900 fill-gray-900 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-gray-950 leading-tight">
                Location
              </p>
              <select
                value={filters.location}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, location: e.target.value }))
                }
                className="w-full bg-transparent text-xs text-gray-600 focus:outline-none cursor-pointer mt-0.5"
              >
                <option value="">Select Location</option>
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Gandhinagar">Gandhinagar</option>
                <option value="Surat">Surat</option>
                <option value="Vadodara">Vadodara</option>
                <option value="Rajkot">Rajkot</option>
              </select>
            </div>
          </div>

          {/* Budget */}
          <div className="md:col-span-3 flex items-center gap-3 px-3 py-1.5 rounded-xl border border-gray-200/80 bg-white">
            <Wallet className="w-5 h-5 text-gray-900 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-gray-950 leading-tight">
                Budget
              </p>
              <select
                value={filters.budget}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, budget: e.target.value }))
                }
                className="w-full bg-transparent text-xs text-gray-600 focus:outline-none cursor-pointer mt-0.5"
              >
                <option value="">Select Budget</option>
                <option value="under-1cr">Under ₹1 Cr</option>
                <option value="1cr-2.5cr">₹1 Cr – ₹2.5 Cr</option>
                <option value="above-2.5cr">Above ₹2.5 Cr</option>
              </select>
            </div>
          </div>

          {/* Search Projects Button */}
          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Search Projects</span>
            </button>
          </div>
        </form>

        {/* Section Heading + Category Filter Pills */}
        <div className="mt-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-1 h-11 rounded-full bg-[#D6A64F] mt-0.5 shrink-0" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
                Our Latest Projects
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                Explore the most promising new projects in prime locations
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All Projects', 'Residential', 'Commercial'].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabSelect(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1f242d] text-white shadow-2xs'
                      : 'bg-white border border-gray-200 text-gray-800 hover:border-[#D6A64F]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <p className="text-gray-700 font-semibold mb-3">
              No projects match your selected search filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilters({ projectType: '', location: '', budget: '' });
                setActiveTab('All Projects');
              }}
              className="px-5 py-2.5 rounded-full bg-[#D6A64F] text-white text-xs font-semibold cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const isFav = favourites.includes(project.id);

              return (
                <div
                  key={project.id}
                  className="group bg-white rounded-2xl border border-gray-200/80 p-3 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Project Image */}
                    <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Top-Left Status Badge */}
                      <span
                        className={`absolute top-3 left-3 rounded-lg text-white text-[11px] font-bold px-2.5 py-1 shadow-xs ${
                          project.statusStyle === 'dark'
                            ? 'bg-[#1f242d]'
                            : 'bg-[#D6A64F]'
                        }`}
                      >
                        {project.status}
                      </span>

                      {/* Top-Right Heart Button */}
                      <button
                        type="button"
                        onClick={(e) => toggleFavourite(e, project.id)}
                        aria-label="Save Project"
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 border border-white/50 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isFav ? 'fill-red-500 text-red-500' : 'text-white'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Title + Location + Emblem */}
                    <div className="pt-3.5 px-1.5 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-extrabold text-gray-950 group-hover:text-[#C5953E] transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-900 fill-gray-900 shrink-0" />
                          <span>{project.location}</span>
                        </div>
                      </div>

                      {renderBrandBadge(project)}
                    </div>

                    {/* Configuration & Price Row */}
                    <div className="mt-3 px-1.5 flex items-center justify-between gap-2 text-xs text-gray-700">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Building2 className="w-3.5 h-3.5 text-gray-800 shrink-0" />
                        <span>{project.config}</span>
                      </span>
                      <span className="text-gray-300">|</span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#C5953E]">
                        <Wallet className="w-3.5 h-3.5 text-[#C5953E] shrink-0" />
                        <span>{project.priceRange}</span>
                      </span>
                    </div>
                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="mt-4 pt-3 border-t border-gray-100 px-1 flex items-center justify-between gap-2.5">
                    <Link
                      to={`/property/${project.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1f242d] hover:bg-[#D6A64F] text-white text-xs font-semibold py-2.5 px-3 transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {project.reraApproved && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#181c22] text-white text-[11px] font-semibold py-2.5 px-3 shrink-0">
                        <span>RERA Approved</span>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Why Choose Our New Projects? Strip */}
        <div className="mt-12 rounded-3xl bg-[#F3ECE2] border border-amber-900/10 overflow-hidden shadow-xs grid grid-cols-1 xl:grid-cols-12 items-center">
          <div className="xl:col-span-4 px-6 py-7 sm:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight leading-snug">
              Why Choose Our <br />
              New Projects?
            </h2>
            <p className="mt-1 text-xs text-gray-700 leading-relaxed">
              Modern living, smart investment and a better future.
            </p>
          </div>

          <div className="xl:col-span-8 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-amber-950/15 py-4 px-2">
            {projectHighlights.map((item) => {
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

        {/* Bottom Newsletter Banner: Be the First to Know */}
        <div className="mt-6 relative rounded-3xl bg-[#181818] text-white overflow-hidden shadow-lg flex flex-col lg:flex-row items-stretch justify-between">
          {/* Left Building Photo */}
          <div className="w-full lg:w-72 h-44 lg:h-auto shrink-0 relative">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"
              alt="New Launch Building"
              className="w-full h-full object-cover"
            />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#181818]" />
          </div>

          {/* Center Text + Right Email Form */}
          <div className="flex-1 px-6 py-7 sm:px-9 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Be the First to Know
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-white/75">
                Get updates on new project launches and exclusive offers.
              </p>
            </div>

            <div className="w-full xl:w-auto xl:min-w-[400px]">
              {subscribed ? (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-white/10 border border-[#E3B35C] px-4 py-2.5 text-xs sm:text-sm text-white">
                  <span>Thank you! You will be notified about new project launches.</span>
                  <button
                    type="button"
                    onClick={() => setSubscribed(false)}
                    className="text-xs font-semibold text-[#E3B35C] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex items-center bg-white rounded-xl p-1.5 shadow-sm"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-transparent px-3.5 py-2 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors cursor-pointer shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProjectsPage;