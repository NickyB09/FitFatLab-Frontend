import axios from 'axios';

import { getAccessToken } from '@/lib/http/authStorage';

/**
 * Cliente HTTP central.
 * Aquí queda concentrada la base URL y la inyección del bearer token.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
