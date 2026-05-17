import axios, { type AxiosRequestConfig } from 'axios';

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    Accept: 'application/json'
  }
} as AxiosRequestConfig);

http.interceptors.request.use(config => {
  config.params = config.params || {};
  return config;
});

export default { request: http };
