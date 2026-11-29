import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Home, Handshake, Star, X } from 'lucide-react';

const stats = [
  {
    icon: Home,
    value: '10K+',
    label: 'Happy Clients',
  },
  {
    icon: Handshake,
    value: '5+ Years',
    label: 'Of Experience',
  },
  {
    icon: Star,
    value: '4.8/5',
    label: 'Customer Rating',
  },
];

const AboutSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="w-full bg-white py-16 sm:py-20">
      {/* Full Width Container matching other sections */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Video Thumbnail Image (5 cols) */}
          <div className="lg:col-span-5">
            <div
              onClick={() => setIsVideoOpen(true)}
              className="group relative h-[280px] sm:h-[330px] w-full rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-gray-100"
            >
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
                alt="Luxury Home Tour"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

              {/* Center Play Button */}
              <button
                type="button"
                aria-label="Play Property Video"
                className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 group-hover:bg-white group-hover:scale-110 shadow-2xl flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <Play className="w-7 h-7 text-gray-900 fill-gray-900 ml-1" />
              </button>
            </div>
          </div>

          {/* Center Column: About Us Text & CTA (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
              <span className="text-sm font-semibold text-gray-800">
                About Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight">
              Building Better Tomorrows
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              We are a trusted real estate platform, helping thousands of families find their dream home. With years of experience and a commitment to excellence, we make property search simple, secure and seamless.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D6A64F] hover:bg-[#c5953e] text-white text-sm font-semibold shadow-md transition-all duration-200"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Column: Stats List (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-center gap-7 lg:pl-6">
            {stats.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D6A64F]/10 flex items-center justify-center shrink-0">
                    <IconComponent className="w-6 h-6 text-[#C5953E] fill-[#C5953E]/20" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950 leading-none">
                      {item.value}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* YouTube Video Modal Popup */}
      {isVideoOpen && (
        <div
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-[#D6A64F] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Responsive 16:9 YouTube Iframe */}
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1"
                title="Real Estate Property Showcase"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSection;