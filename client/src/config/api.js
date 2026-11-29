const defaultApiUrl = import.meta.env.DEV
  ? 'http://localhost:5000'
  : 'https://real-estate-website-using-full-stack-1.onrender.com';

export const API_BASE_URL = (import.meta.env.VITE_API_URL || defaultApiUrl).replace(
  /\/+$/,
  ''
);
