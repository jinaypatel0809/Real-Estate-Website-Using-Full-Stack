import { ArrowRight, Heart } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import useProperties from "../../hooks/useProperties";

const RecentlyAdded = () => {
    const { properties, loading, error } = useProperties();
    const [favourites, setFavourites] = useState([]);
    const recentProperties = properties.slice(0, 6);

    const toggleFavourite = (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        setFavourites((prev) => 
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    return(
        <section className="w-full bg-white py-16 sm:py-20 overflow-hidden">
            {/* Full Width Header Container  */}
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <div className="flex items-center gap-2.5 mb-2">
                            <span className="w-7 h-[3px] rounded-full bg-[#D6A64F]" />
                            <span className="text-sm font-medium text-gray-600">
                                Latest Properties
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
                            Recently Added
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

            {/* Full Width Horizontal Container with Hidden Scrollbar */}
            <div className="w-full overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 min-w-[780px] sm:min-w-0">
                    {!loading && error && (
                        <p className="col-span-full text-sm text-red-600">{error}</p>
                    )}
                    {!loading && !error && recentProperties.length === 0 && (
                        <p className="col-span-full text-sm text-gray-600">
                            No admin-listed properties yet.
                        </p>
                    )}
                    {recentProperties.map((property) => {
                        const isFav = favourites.includes(property._id);

                        return(
                            <Link
                                key={property._id}
                                to={`/property/${property._id}`}
                                className="group relative h-44 sm:h-48 rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                            >
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

                                {/* Top-Right Favourite Heart Icon */}
                                <button
                                    type="button"
                                    onClick={(e) => toggleFavourite(e, property._id)}
                                    title={isFav ? 'Remove From Favourites' : 'Save Property'}
                                    className="absolute top-3 right-3 w-8 h-8 rounded-full border border-white/60 bg-black/20 hover:bg-black/45 flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    <Heart
                                        className={`w-4 h-4 transition-colors ${
                                            isFav ? 'fill-red-500 text-red-500' : 'text-white'
                                        }`}
                                    />
                                </button>
                                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                                    <p className="truncate text-sm font-bold">{property.title}</p>
                                    <p className="truncate text-xs text-white/80">
                                        {property.priceLabel || `₹ ${Number(property.priceNumeric || 0).toLocaleString('en-IN')}`}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default RecentlyAdded;