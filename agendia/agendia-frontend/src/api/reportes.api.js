import api from './axios'

export const reporteCitasPorFecha = (params) => api.get('/reportes/citas-por-fecha', { params })
export const reporteCitasPorProfesional = (params) => api.get('/reportes/citas-por-profesional', { params })
export const reporteClientesAtendidos = (params) => api.get('/reportes/clientes-atendidos', { params })
