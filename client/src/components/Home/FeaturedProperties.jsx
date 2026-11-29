import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MapPin, BedDouble, Bath, Maximize2 } from 'lucide-react';
import useProperties from '../../hooks/useProperties';

const FeaturedProperties = () => {
  const { properties, loading, error } = useProperties();
  const [favourites, setFavourites] = useState([]);
  const featuredProperties = properties.slice(0, 7);

  const toggleFavourite = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 overflow-hidden">
      {/* Full Width Header Container (Left Title & Right Button) */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
              <span className="text-sm font-medium text-gray-600">
                Featured Properties
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
              Our Premium Listings
            </h2>
          </div>

          <Link
            to="/properties"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D6A64F]/60 bg-white hover:bg-[#D6A64F] text-gray-900 hover:text-white text-sm font-semibold transition-all duration-200 shadow-xs"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Full Width Horizontal Scrollable Container with Hidden Scrollbar */}
      <div className="w-full overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8">
        <div className="flex items-stretch gap-6 w-max pb-4">
          {!loading && error && <p className="text-sm text-red-600">{error}</p>}
          {!loading && !error && featuredProperties.length === 0 && (
            <p className="text-sm text-gray-600">No admin-listed properties yet.</p>
          )}
          {featuredProperties.map((property) => {
            const isFav = favourites.includes(property._id);

            return (
              <Link
                key={property._id}
                to={`/property/${property._id}`}
                className="group bg-white rounded-2xl border border-gray-100 p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_14px_35px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col w-[300px] sm:w-[320px] shrink-0"
              >
                {/* Property Image Container */}
                <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top-Right Favourite Heart Icon */}
                  <button
                    type="button"
                    onClick={(e) => toggleFavourite(e, property._id)}
                    title={isFav ? 'Remove from Favourites' : 'Save Property'}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xs border border-white/40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        isFav ? 'fill-red-500 text-red-500' : 'text-white'
                      }`}
                    />
                  </button>

                  {/* Bottom-Left Price Badge */}
                  <div className="absolute bottom-3 left-3 bg-[#15181e]/85 backdrop-blur-xs text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-lg shadow-md">
                    {property.priceLabel || `₹ ${Number(property.priceNumeric || 0).toLocaleString('en-IN')}`}
                  </div>
                </div>

                {/* Card Details */}
                <div className="pt-4 pb-1 px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-[#c5953e] transition-colors line-clamp-1">
                      {property.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium mt-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gray-900 shrink-0 fill-gray-900" />
                      <span>{property.location}</span>
                    </div>
                  </div>

                  {/* Specs Footer: Bed | Bath | Sq.Ft */}
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] sm:text-xs text-gray-500 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="w-3.5 h-3.5 text-gray-600" />
                      {property.bedrooms} Bed
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-gray-600" />
                      {property.bathrooms} Bath
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-gray-600" />
                      {property.area}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;