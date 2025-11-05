import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: async (data) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },
  
  signin: async (data) => {
    const response = await api.post('/auth/signin', data);
    return response.data;
  },
  
  verifyConfig: async (configKey) => {
    const response = await api.post('/auth/verify-config', { configKey });
    return response.data;
  },
};