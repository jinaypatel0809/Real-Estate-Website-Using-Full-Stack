import { useEffect, useState } from 'react';

export const resolvePropertyImage = (image) => {
  if (!image || /^(https?:|data:)/i.test(image)) return image || '';
  return `http://localhost:5000${image.startsWith('/') ? '' : '/'}${image}`;
};

const useProperties = (endpoint = '/api/properties') => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadProperties = async () => {
      try {
        const response = await fetch(`http://localhost:5000${endpoint}`);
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

    loadProperties();
    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  return { properties, loading, error };
};

export default useProperties;
