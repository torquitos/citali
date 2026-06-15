import api from './axios';

export const citasPorFecha = async (params = {}) => {
  const { data } = await api.get('/reportes/citas-por-fecha', { params });
  return data;
};

export const citasPorProfesional = async (params = {}) => {
  const { data } = await api.get('/reportes/citas-por-profesional', { params });
  return data;
};

export const clientesAtendidos = async (params = {}) => {
  const { data } = await api.get('/reportes/clientes-atendidos', { params });
  return data;
};
