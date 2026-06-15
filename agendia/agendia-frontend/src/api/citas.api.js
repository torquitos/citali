import api from './axios';

export const listar = async (params = {}) => {
  const { data } = await api.get('/citas', { params });
  return data;
};

export const obtenerPorId = async (id) => {
  const { data } = await api.get(`/citas/${id}`);
  return data;
};

export const crear = async (formData) => {
  const { data } = await api.post('/citas', formData);
  return data;
};

export const actualizar = async (id, formData) => {
  const { data } = await api.put(`/citas/${id}`, formData);
  return data;
};

export const cambiarEstado = async (id, formData) => {
  const { data } = await api.patch(`/citas/${id}/estado`, formData);
  return data;
};

export const eliminar = async (id) => {
  const { data } = await api.delete(`/citas/${id}`);
  return data;
};
