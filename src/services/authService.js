import api from './api';

export const loginAPI = (credentials) => {
  return api.post('/auth/login', credentials);
};

export const getUserAPI = () => {
  return api.get('/auth/me');
};

export const logoutAPI = () => {
  return api.post('/auth/logout');
};

export const refreshAPI = () => {
  return api.post('/auth/refresh');
};
