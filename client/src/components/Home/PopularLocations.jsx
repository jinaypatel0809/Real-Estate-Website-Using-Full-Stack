import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MapPin } from 'lucide-react';

const locations = [
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    image:
      'https://th.bing.com/th/id/OIP.u2MaMb7EJ7KnksDEhyApHgHaEK?w=296&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 'gandhinagar',
    name: 'Gandhinagar',
    image:
      'https://th.bing.com/th/id/OIP.8qlSy30hXzGtIUfZyHCDEQHaEK?w=323&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 'surat',
    name: 'Surat',
    image:
      'https://th.bing.com/th/id/OIP.odWYXnwope3KcvkhdsGkKgHaE8?w=263&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 'vadodara',
    name: 'Vadodara',
    image:
      'https://th.bing.com/th/id/OIP.7BrxQSiyr_FKsBtDuMaiFwHaEo?w=295&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    image:
      'https://th.bing.com/th/id/OIP.A1kjTWvrFiCPC9EQqPAvIAHaEu?w=326&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    image:
      'data:image/webp;base64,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',
  },
];

const PopularLocations = () => {
  const [savedLocations, setSavedLocations] = useState([]);

  const toggleSaveLocation = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedLocations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 overflow-hidden">
      {/* Full Width Header Container */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
              <span className="text-sm font-medium text-gray-600">
                Popular Locations
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              Top Locations
            </h2>
          </div>

          <Link
            to="/properties"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D6A64F]/60 bg-white hover:bg-[#D6A64F] text-gray-900 hover:text-white text-sm font-semibold transition-all duration-200 shadow-xs"
          >
            <span>View More Locations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Full Width Horizontal Container with Hidden Scrollbar */}
      <div className="w-full overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 min-w-[780px] sm:min-w-0">
          {locations.map((city) => {
            const isSaved = savedLocations.includes(city.id);

            return (
              <Link
                key={city.id}
                to={`/properties?location=${city.id}`}
                className="group relative h-44 sm:h-48 rounded-2xl overflow-hidden bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15 group-hover:from-black/85 transition-colors" />

                {/* Top-Right Heart Button */}
                <button
                  type="button"
                  onClick={(e) => toggleSaveLocation(e, city.id)}
                  title={isSaved ? 'Remove from Saved' : 'Save Location'}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full border border-white/50 bg-black/25 hover:bg-black/50 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isSaved ? 'fill-red-500 text-red-500' : 'text-white'
                    }`}
                  />
                </button>

                {/* Bottom-Left Location Pin + City Name */}
                <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 text-white">
                  <MapPin className="w-4 h-4 text-white fill-white shrink-0" />
                  <span className="text-sm font-bold tracking-wide">
                    {city.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PopularLocations;