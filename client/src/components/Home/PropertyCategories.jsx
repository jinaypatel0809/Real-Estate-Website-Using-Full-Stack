import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Building2, Store, Briefcase, Map } from 'lucide-react';

const categories = [
  { name: 'Apartments', path: '/properties/apartments', icon: Home },
  { name: 'Villas', path: '/properties/villas', icon: Building2 },
  { name: 'Houses', path: '/properties/independent-houses', icon: Home },
  { name: 'Commercial', path: '/properties/commercial', icon: Store },
  { name: 'Office Spaces', path: '/properties/office-spaces', icon: Briefcase },
  { name: 'Plots & Land', path: '/properties/plots-land', icon: Map },
];

const PropertyCategories = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      {/* Full Width Container matching above sections */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        
        {/* Outer Light Gray Card Wrapper */}
        <div className="bg-[#F8F9FA] rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            
            {/* Left Side: Title & Explore All Button */}
            <div className="lg:max-w-xs shrink-0">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
                <span className="text-sm font-medium text-gray-600">
                  Browse By Category
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-3">
                Property Types
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Find the perfect property that fits your needs.
              </p>
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-950 hover:bg-[#D6A64F] text-white text-sm font-semibold transition-all duration-200 shadow-md"
              >
                <span>Explore All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Side: Category Cards Grid (No Scrollbar, cleanly wrapped) */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
              {categories.map((cat, index) => {
                const IconComponent = cat.icon;
                return (
                  <Link
                    key={index}
                    to={cat.path}
                    className="group bg-white rounded-2xl border border-gray-200/80 p-6 flex flex-col items-center justify-center text-center shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgb(214,166,79,0.15)] hover:border-[#D6A64F] transition-all duration-300 aspect-square"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 group-hover:bg-[#D6A64F]/10 flex items-center justify-center text-gray-900 group-hover:text-[#D6A64F] transition-colors mb-4">
                      <IconComponent className="w-7 h-7 stroke-[1.75]" />
                    </div>
                    <span className="text-sm font-bold text-gray-900 group-hover:text-[#D6A64F] transition-colors">
                      {cat.name}
                    </span>
                  </Link>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PropertyCategories;