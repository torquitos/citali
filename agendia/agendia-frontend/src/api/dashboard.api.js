import api from './axios';

export const resumen = async () => {
  const { data } = await api.get('/dashboard/resumen');
  return data;
};

export const citasHoy = async () => {
  const { data } = await api.get('/dashboard/citas-hoy');
  return data;
};

export const estadisticasSemanales = async () => {
  const { data } = await api.get('/dashboard/estadisticas-semanales');
  return data;
};
