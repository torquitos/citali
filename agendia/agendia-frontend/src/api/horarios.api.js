import api from './axios';

export const listar = async (profesionalId) => {
  const { data } = await api.get(`/horarios/${profesionalId}`);
  return data;
};

export const actualizar = async (profesionalId, horarios) => {
  const { data } = await api.put(`/horarios/${profesionalId}`, { horarios });
  return data;
};
