import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/api';

export const resolvePropertyImage = (image) => {
  if (!image || /^(https?:|data:)/i.test(image)) return image || '';
  return `${API_BASE_URL}${image.startsWith('/') ? '' : '/'}${image}`;
};

export const notifyPropertiesChanged = () => {
  const changeId = `${Date.now()}-${Math.random()}`;
  localStorage.setItem('properties-updated', changeId);
  window.dispatchEvent(new Event('properties-updated'));
};

const useProperties = (endpoint = '/api/properties') => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadProperties = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          cache: 'no-store',
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Unable to load properties.');
        }
        if (!Array.isArray(data.properties)) {
          throw new Error('The server returned an invalid properties list.');
        }
        if (!cancelled) {
          setProperties(
            data.properties.map((property) => ({
              ...property,
              image: resolvePropertyImage(property.image),
            }))
          );
          setError('');
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message || 'Unable to load properties.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    const handleStorageChange = (event) => {
      if (event.key === 'properties-updated') loadProperties();
    };

    loadProperties();
    window.addEventListener('properties-updated', loadProperties);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      cancelled = true;
      window.removeEventListener('properties-updated', loadProperties);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [endpoint]);

  return { properties, loading, error };
};

export default useProperties;
