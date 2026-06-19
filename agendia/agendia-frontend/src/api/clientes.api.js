import api from './axios'

export const listarClientes = (params) => api.get('/clientes', { params })
export const obtenerCliente = (id) => api.get(`/clientes/${id}`)
export const crearCliente = (data) => api.post('/clientes', data)
export const actualizarCliente = (id, data) => api.put(`/clientes/${id}`, data)
export const eliminarCliente = (id) => api.delete(`/clientes/${id}`)
export const obtenerHistorial = (id) => api.get(`/clientes/${id}/historial`)
