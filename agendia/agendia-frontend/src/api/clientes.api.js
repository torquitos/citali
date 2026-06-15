import api from './axios';

export const listar = async (params = {}) => {
  const { data } = await api.get('/clientes', { params });
  return data;
};

export const obtenerPorId = async (id) => {
  const { data } = await api.get(`/clientes/${id}`);
  return data;
};

export const crear = async (formData) => {
  const { data } = await api.post('/clientes', formData);
  return data;
};

export const actualizar = async (id, formData) => {
  const { data } = await api.put(`/clientes/${id}`, formData);
  return data;
};

export const eliminar = async (id) => {
  const { data } = await api.delete(`/clientes/${id}`);
  return data;
};

export const historial = async (id) => {
  const { data } = await api.get(`/clientes/${id}/historial`);
  return data;
};
