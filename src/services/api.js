import axios from 'axios';

// Base URL comes from VITE_API_URL when the backend is deployed; '/api' is proxied in dev (see vite.config.js).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

export const sendContactMessage = (payload) => api.post('/contact', payload).then((res) => res.data);
