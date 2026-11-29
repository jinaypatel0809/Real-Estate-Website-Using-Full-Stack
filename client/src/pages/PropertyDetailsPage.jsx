import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bath, BedDouble, MapPin, Maximize2 } from 'lucide-react';
import { resolvePropertyImage } from '../hooks/useProperties';
import { API_BASE_URL } from '../config/api';

const formatPrice = (price) => `₹ ${Number(price || 0).toLocaleString('en-IN')}`;

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const [requestError, setRequestError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loadProperty = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_BASE_URL}/api/properties/${id}`, {
          cache: 'no-store',
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load property.');
        if (!cancelled) {
          setProperty({
            ...data.property,
            image: resolvePropertyImage(data.property.image),
          });
        }
      } catch (loadError) {
        if (!cancelled) {
          setProperty(null);
          setError(loadError.message || 'Unable to load property.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProperty();
    const handleStorageChange = (event) => {
      if (event.key === 'properties-updated') loadProperty();
    };
    window.addEventListener('properties-updated', loadProperty);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      cancelled = true;
      window.removeEventListener('properties-updated', loadProperty);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [id]);

  const requireUserSignIn = () => {
    if (localStorage.getItem('authToken')) return true;
    navigate('/login', { state: { from: location.pathname } });
    return false;
  };

  const submitEnquiry = async (event) => {
    event.preventDefault();
    if (!requireUserSignIn() || !property) return;

    setSubmitting(true);
    setRequestError('');
    setNotice('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('authToken')}`,
        },
        body: JSON.stringify({ propertyId: property._id, message }),
      });
      const data = await response.json();
      if (!response.ok) {
        setRequestError(data.message || 'Unable to send enquiry.');
        return;
      }

      setNotice(data.message);
      setMessage('');
      setEnquiryOpen(false);
    } catch (requestFailure) {
      setRequestError(requestFailure.message || 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const submitBooking = async () => {
    if (!requireUserSignIn() || !property) return;

    setSubmitting(true);
    setRequestError('');
    setNotice('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('authToken')}`,
        },
        body: JSON.stringify({ propertyId: property._id }),
      });
      const data = await response.json();
      if (!response.ok) {
        setRequestError(data.message || 'Unable to submit booking request.');
        return;
      }

      setNotice(data.message);
    } catch (requestFailure) {
      setRequestError(requestFailure.message || 'Unable to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="py-24 text-center text-sm text-gray-600">Loading property...</p>;
  }

  if (error || !property) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-sm text-red-600">{error || 'Property not found.'}</p>
        <Link to="/properties" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#B17B19]">
          <ArrowLeft className="h-4 w-4" />
          Back to properties
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-[65vh] bg-[#F8F9FA] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link to="/properties" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#B17B19]">
          <ArrowLeft className="h-4 w-4" />
          All Properties
        </Link>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          {property.image ? (
            <img src={property.image} alt={property.title} className="max-h-[560px] w-full object-cover" />
          ) : (
            <div className="flex h-80 items-center justify-center bg-gray-100 text-sm text-gray-500">
              No property image
            </div>
          )}

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-[#B17B19]">
                {property.type}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold text-gray-950 sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-gray-600">
                <MapPin className="h-5 w-5 shrink-0" />
                {property.location}
              </p>
              <p className="mt-5 text-3xl font-extrabold text-gray-950">
                {property.priceLabel || formatPrice(property.priceNumeric)}
              </p>

              <div className="mt-6 flex flex-wrap gap-5 border-t border-gray-100 pt-5 text-sm text-gray-700">
                {property.bedrooms > 0 && (
                  <span className="inline-flex items-center gap-2">
                    <BedDouble className="h-5 w-5" />
                    {property.bedrooms} Bedrooms
                  </span>
                )}
                {property.bathrooms > 0 && (
                  <span className="inline-flex items-center gap-2">
                    <Bath className="h-5 w-5" />
                    {property.bathrooms} Bathrooms
                  </span>
                )}
                {property.area && (
                  <span className="inline-flex items-center gap-2">
                    <Maximize2 className="h-5 w-5" />
                    {property.area}
                  </span>
                )}
              </div>

              <div className="mt-8">
                <h2 className="text-lg font-bold text-gray-950">Property Details</h2>
                {property.description && (
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">
                    {property.description}
                  </p>
                )}
                <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <dt className="text-gray-500">Category</dt>
                    <dd className="mt-1 font-semibold capitalize text-gray-900">
                      {property.category.replaceAll('-', ' ')}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <dt className="text-gray-500">Status</dt>
                    <dd className="mt-1 font-semibold text-gray-900">{property.status}</dd>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <dt className="text-gray-500">City</dt>
                    <dd className="mt-1 font-semibold text-gray-900">{property.city}</dd>
                  </div>
                  {property.area && (
                    <div className="rounded-xl bg-gray-50 p-3">
                      <dt className="text-gray-500">Area</dt>
                      <dd className="mt-1 font-semibold text-gray-900">{property.area}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            <aside className="h-fit w-full rounded-2xl border border-gray-200 bg-gray-50 p-5 lg:w-72">
              <h2 className="text-lg font-bold text-gray-950">Interested in this property?</h2>
              <p className="mt-2 text-sm text-gray-600">
                Send an enquiry or submit a booking request to the admin.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (requireUserSignIn()) {
                    setRequestError('');
                    setEnquiryOpen(true);
                  }
                }}
                className="mt-5 w-full rounded-xl border border-[#D6A64F] bg-white px-4 py-3 text-sm font-bold text-[#94620E] hover:bg-amber-50"
              >
                Enquiries
              </button>
              <button
                type="button"
                disabled={submitting || property.status === 'Sold'}
                onClick={submitBooking}
                className="mt-3 w-full rounded-xl bg-[#E59A1C] px-4 py-3 text-sm font-bold text-white hover:bg-[#cf8610] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {property.status === 'Sold' ? 'Unavailable' : submitting ? 'Submitting...' : 'Book Now'}
              </button>
            </aside>
          </div>
        </div>

        {(notice || requestError) && (
          <p className={`mt-4 rounded-xl px-4 py-3 text-sm ${requestError ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {requestError || notice}
          </p>
        )}
      </div>

      {enquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={submitEnquiry} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-gray-950">Enquire about {property.title}</h2>
            <label className="mt-4 block text-sm font-semibold text-gray-800" htmlFor="enquiry-message">
              Your message
            </label>
            <textarea
              id="enquiry-message"
              required
              minLength={5}
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-2 w-full resize-y rounded-xl border border-gray-300 p-3 text-sm text-gray-900 outline-none focus:border-[#D6A64F]"
              placeholder="Ask a question about this property..."
            />
            {requestError && <p className="mt-2 text-sm text-red-600">{requestError}</p>}
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#E59A1C] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};

export default PropertyDetailsPage;
