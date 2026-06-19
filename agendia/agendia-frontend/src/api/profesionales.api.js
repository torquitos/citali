import api from './axios'

export const listarProfesionales = (params) => api.get('/profesionales', { params })
export const obtenerProfesional = (id) => api.get(`/profesionales/${id}`)
export const crearProfesional = (data) => api.post('/profesionales', data)
export const actualizarProfesional = (id, data) => api.put(`/profesionales/${id}`, data)
export const eliminarProfesional = (id) => api.delete(`/profesionales/${id}`)
export const obtenerDisponibilidad = (id, fecha) => api.get(`/profesionales/${id}/disponibilidad`, { params: { fecha } })
