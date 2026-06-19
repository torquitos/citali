import api from './axios'

export const listarCitas = (params) => api.get('/citas', { params })
export const obtenerCita = (id) => api.get(`/citas/${id}`)
export const crearCita = (data) => api.post('/citas', data)
export const actualizarCita = (id, data) => api.put(`/citas/${id}`, data)
export const cambiarEstadoCita = (id, estado, motivoCancelacion) => api.patch(`/citas/${id}/estado`, { estado, motivoCancelacion })
export const eliminarCita = (id) => api.delete(`/citas/${id}`)
