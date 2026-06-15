import api from './axios';

export const listar = async () => {
  const { data } = await api.get('/especialidades');
  return data;
};

export const crear = async (formData) => {
  const { data } = await api.post('/especialidades', formData);
  return data;
};

export const actualizar = async (id, formData) => {
  const { data } = await api.put(`/especialidades/${id}`, formData);
  return data;
};

export const eliminar = async (id) => {
  const { data } = await api.delete(`/especialidades/${id}`);
  return data;
};
