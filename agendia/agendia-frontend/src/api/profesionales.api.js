import api from './axios';

export const listar = async (params = {}) => {
  const { data } = await api.get('/profesionales', { params });
  return data;
};

export const obtenerPorId = async (id) => {
  const { data } = await api.get(`/profesionales/${id}`);
  return data;
};

export const crear = async (formData) => {
  const { data } = await api.post('/profesionales', formData);
  return data;
};

export const actualizar = async (id, formData) => {
  const { data } = await api.put(`/profesionales/${id}`, formData);
  return data;
};

export const eliminar = async (id) => {
  const { data } = await api.delete(`/profesionales/${id}`);
  return data;
};

export const disponibilidad = async (id, fecha) => {
  const { data } = await api.get(`/profesionales/${id}/disponibilidad`, { params: { fecha } });
  return data;
};
