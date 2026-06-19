import api from './axios'

export const listarUsuarios = (params) => api.get('/usuarios', { params })
export const obtenerUsuario = (id) => api.get(`/usuarios/${id}`)
export const crearUsuario = (data) => api.post('/usuarios', data)
export const actualizarUsuario = (id, data) => api.put(`/usuarios/${id}`, data)
export const toggleActivoUsuario = (id) => api.patch(`/usuarios/${id}/activar`)
export const eliminarUsuario = (id) => api.delete(`/usuarios/${id}`)
