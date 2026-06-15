import api from './axios';

export const listar = async (params = {}) => {
  const { data } = await api.get('/usuarios', { params });
  return data;
};

export const obtenerPorId = async (id) => {
  const { data } = await api.get(`/usuarios/${id}`);
  return data;
};

export const crear = async (formData) => {
  const { data } = await api.post('/usuarios', formData);
  return data;
};

export const actualizar = async (id, formData) => {
  const { data } = await api.put(`/usuarios/${id}`, formData);
  return data;
};

export const toggleActivo = async (id) => {
  const { data } = await api.patch(`/usuarios/${id}/activar`);
  return data;
};

export const eliminar = async (id) => {
  const { data } = await api.delete(`/usuarios/${id}`);
  return data;
};
