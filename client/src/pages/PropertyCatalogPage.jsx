import React, { useMemo, useState } from 'react';
import { Bath, BedDouble, MapPin, Maximize2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import useProperties from '../hooks/useProperties';

const categoryDetails = {
  residential: { title: 'Residential Properties', description: 'Admin-listed residential properties.' },
  commercial: { title: 'Commercial Properties', description: 'Admin-listed commercial properties.' },
  apartments: { title: 'Apartments', description: 'Admin-listed apartments.' },
  villas: { title: 'Villas', description: 'Admin-listed villas.' },
  'independent-houses': { title: 'Independent Houses', description: 'Admin-listed independent houses.' },
  'plots-land': { title: 'Plots & Land', description: 'Admin-listed plots and land.' },
  'office-spaces': { title: 'Office Spaces', description: 'Admin-listed office spaces.' },
  'new-projects': { title: 'New Projects', description: 'Admin-listed new projects.' },
};

const formatPrice = (price) => `₹ ${Number(price || 0).toLocaleString('en-IN')}`;

const PropertyCatalogPage = ({ category = 'all' }) => {
  const { properties, loading, error } = useProperties();
  const [search, setSearch] = useState('');

  const visibleProperties = useMemo(() => {
    const query = search.trim().toLowerCase();
    return properties.filter((property) => {
      const matchesCategory = category === 'all' || property.category === category;
      const matchesSearch =
        !query ||
        property.title.toLowerCase().includes(query) ||
        property.location.toLowerCase().includes(query) ||
        property.city.toLowerCase().includes(query) ||
        property.type.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, properties, search]);

  const categoryInfo = categoryDetails[category];
  const title = category === 'all' ? 'All Properties' : categoryInfo.title;
  const description =
    category === 'all'
      ? 'Browse every property added by the admin.'
      : categoryInfo.description;

  return (
    <section className="min-h-[65vh] bg-[#F8F9FA] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-[#B17B19]">RealEstate Listings</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-gray-600">{description}</p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search properties..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-[#D6A64F]"
            />
          </label>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-16 text-center text-sm text-gray-600">Loading properties...</p>
        ) : !error && visibleProperties.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <h2 className="text-lg font-bold text-gray-900">No properties listed yet</h2>
            <p className="mt-2 text-sm text-gray-600">
              Properties added by the admin will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProperties.map((property) => (
              <Link
                key={property._id}
                to={`/property/${property._id}`}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                {property.image ? (
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-gray-100 text-sm text-gray-500">
                    No property image
                  </div>
                )}
                <div className="p-5">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#B17B19]">
                        {categoryDetails[property.category]?.title || property.category}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-gray-950">{property.title}</h2>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {property.status}
                    </span>
                  </div>
                  <p className="text-xl font-extrabold text-gray-900">
                    {property.priceLabel || formatPrice(property.priceNumeric)}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {property.location}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-gray-100 pt-4 text-xs font-medium text-gray-600">
                    <span>{property.type}</span>
                    {property.bedrooms > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="h-3.5 w-3.5" />
                        {property.bedrooms} Bed
                      </span>
                    )}
                    {property.bathrooms > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Bath className="h-3.5 w-3.5" />
                        {property.bathrooms} Bath
                      </span>
                    )}
                    {property.area && (
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3.5 w-3.5" />
                        {property.area}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertyCatalogPage;
