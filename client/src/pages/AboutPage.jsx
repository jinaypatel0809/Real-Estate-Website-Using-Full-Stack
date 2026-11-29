import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ArrowRight,
  Handshake,
  MapPin,
  Star,
  Target,
  Eye,
  Gem,
  ChevronLeft,
  Quote,
} from 'lucide-react';

const statsCards = [
  {
    id: 'clients',
    value: '5K+',
    label: 'Happy Clients',
    icon: Home,
  },
  {
    id: 'listed',
    value: '1K+',
    label: 'Properties Listed',
    icon: Handshake,
  },
  {
    id: 'cities',
    value: '10+',
    label: 'Cities Covered',
    icon: MapPin,
  },
  {
    id: 'rating',
    value: '4.8/5',
    label: 'Client Rating',
    icon: Star,
  },
];

const pillars = [
  {
    title: 'Our Mission',
    description:
      'To provide the best real estate solutions with trust, transparency and technology.',
    icon: Target,
  },
  {
    title: 'Our Vision',
    description:
      'To become the most preferred real estate platform in India.',
    icon: Eye,
  },
  {
    title: 'Our Values',
    description: 'Trust  |  Transparency  |  Customer First',
    icon: Gem,
  },
];

const teamMembers = [
  {
    name: 'Jinay Patel',
    role: 'Founder & CEO',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Priya Shah',
    role: 'Property Advisor',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Meet Desai',
    role: 'Sales Manager',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dhruvi Patel',
    role: 'Client Relations',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
];

const testimonialsList = [
  {
    id: 'ravi',
    quote: '“RealEstate made our home buying journey so easy. Highly recommended!”',
    name: 'Ravi Patel',
    city: 'Ahmedabad',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'neha',
    quote: '“Professional team, transparent process and excellent support!”',
    name: 'Neha Shah',
    city: 'Surat',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'dharmik',
    quote: '“Best platform for buying and selling properties. Great experience!”',
    name: 'Dharmik Mehta',
    city: 'Vadodara',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'kavita',
    quote: '“Verified listings and quick documentation helped us finalize our villa smoothly.”',
    name: 'Kavita Joshi',
    city: 'Gandhinagar',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
];

const AboutPage = () => {
  const [testimonialStart, setTestimonialStart] = useState(0);

  const visibleTestimonials = Array.from({ length: 3 }, (_, idx) => {
    const index = (testimonialStart + idx) % testimonialsList.length;
    return testimonialsList[index];
  });

  const handlePrevTestimonials = () => {
    setTestimonialStart((prev) =>
      prev === 0 ? testimonialsList.length - 1 : prev - 1
    );
  };

  const handleNextTestimonials = () => {
    setTestimonialStart((prev) => (prev + 1) % testimonialsList.length);
  };

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-60 sm:h-68 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="About Us Luxury Residence Banner"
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
            <span className="text-white font-medium">About Us</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-[#E3B35C]">Us</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
            Building trust, creating better living and turning dreams into reality.
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Page Container */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Section 1: Our Story / Who We Are + Right Stats Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left Office Reception Photo (4 cols) */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl overflow-hidden border border-gray-200/80 shadow-sm bg-white h-80 sm:h-96">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80"
                alt="RealEstate Office Reception"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Story Copy (5 cols) */}
          <div className="lg:col-span-5 px-1 sm:px-2">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] font-extrabold tracking-wider uppercase text-[#C5953E]">
                OUR STORY
              </span>
              <span className="w-16 h-[2px] bg-[#E3B35C]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              Who We <span className="text-[#E3B35C]">Are?</span>
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              RealEstate is a modern and trusted property platform, dedicated to
              helping you find, buy, sell and invest in the best properties — from
              homes and apartments to villas, plots and commercial spaces.
            </p>

            <p className="mt-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
              With a vision to make real estate simple, transparent and
              hassle-free, we are committed to delivering the best experience to
              our clients.
            </p>

            <div className="mt-6">
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 rounded-full bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 shadow-sm transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Vertical Stats Stack (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            {statsCards.map((stat) => {
              const IconComp = stat.icon;
              return (
                <div
                  key={stat.id}
                  className="bg-white rounded-2xl border border-gray-200/80 px-4 py-3 shadow-2xs flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0">
                    <IconComp
                      className={`w-5 h-5 text-[#D6A64F] ${
                        stat.id === 'cities' || stat.id === 'rating'
                          ? 'fill-[#D6A64F]'
                          : ''
                      }`}
                    />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-gray-950 leading-tight">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-medium text-gray-600">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Our Mission, Our Vision & Our Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-[#F9F4EC] border border-amber-900/10 px-6 py-7 text-center shadow-2xs flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-900 mb-2.5">
                  <IconComp className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-gray-950">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-700 max-w-xs leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Section 3: Meet Our Team */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center pt-2">
          {/* Left Intro & Join Button (3 cols) */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] font-extrabold tracking-wider uppercase text-[#C5953E]">
                OUR TEAM
              </span>
              <span className="w-14 h-[2px] bg-[#E3B35C]" />
            </div>

            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight leading-tight">
              Meet Our <span className="text-[#E3B35C]">Team</span>
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              A passionate team of real estate professionals working to help you
              achieve your property goals.
            </p>

            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6A64F] text-gray-950 hover:bg-[#D6A64F] hover:text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors"
              >
                <span>Join Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 4 Team Member Cards (9 cols) */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-gray-200/80 p-2.5 shadow-2xs hover:shadow-md transition-shadow text-center"
              >
                <div className="h-52 w-full rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1.5">
                  <h3 className="text-sm sm:text-base font-extrabold text-gray-950">
                    {member.name}
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Client Testimonials */}
        <section className="pt-2">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="text-[11px] font-extrabold tracking-wider uppercase text-[#C5953E]">
                  CLIENT TESTIMONIALS
                </span>
                <span className="w-16 h-[2px] bg-[#E3B35C]" />
              </div>
              <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">
                What Our Clients <span className="text-[#E3B35C]">Say</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Real stories from our happy clients.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrevTestimonials}
                aria-label="Previous Testimonials"
                className="w-9 h-9 rounded-full bg-white border border-gray-200 hover:border-[#D6A64F] text-gray-800 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonials}
                aria-label="Next Testimonials"
                className="w-9 h-9 rounded-full bg-white border border-gray-200 hover:border-[#D6A64F] text-gray-800 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#E3B35C] fill-[#E3B35C] mb-2" />
                  <p className="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-gray-950 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-gray-600">{item.city}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 text-[#E3B35C] fill-[#E3B35C]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Bottom CTA Banner */}
        <section className="relative rounded-3xl bg-[#161616] text-white overflow-hidden shadow-lg flex flex-col lg:flex-row items-stretch justify-between">
          {/* Left Luxury House Photo */}
          <div className="w-full lg:w-72 xl:w-80 h-44 lg:h-auto shrink-0 relative">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
              alt="Dream Property Showcase"
              className="w-full h-full object-cover"
            />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#161616]" />
          </div>

          {/* Center Copy + Right Browse Properties CTA */}
          <div className="flex-1 px-6 py-7 sm:px-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-[#E3B35C] block mb-1">
                Let&apos;s Get Started
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Find Your Dream Property Today!
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-white/75">
                Buy, Sell or Rent with RealEstate – Your Trusted Partner.
              </p>
            </div>

            <Link
              to="/properties"
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md transition-colors shrink-0"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;