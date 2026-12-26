import axios from 'axios';

const API = axios.create({
  baseURL: 'http://13.232.188.236:5000/api',
});

// Automatically attach the JWT token to every request if logged in
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;