import api from './api';

export const getBarang = () => {
  return api.get('/barang');
};

export const getBarangById = (id) => {
  return api.get(`/barang/${id}`);
};

export const tambahBarang = (data) => {
  return api.post('/barang', data);
};

export const updateBarang = (id, data) => {
  return api.put(`/barang/${id}`, data);
};

export const hapusBarang = (id) => {
  return api.delete(`/barang/${id}`);
};
