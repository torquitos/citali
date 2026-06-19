import api from './axios'

export const obtenerResumen = () => api.get('/dashboard/resumen')
export const obtenerCitasHoy = () => api.get('/dashboard/citas-hoy')
export const obtenerEstadisticasSemanales = () => api.get('/dashboard/estadisticas-semanales')
