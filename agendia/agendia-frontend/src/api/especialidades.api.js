import api from './axios'

export const listarEspecialidades = () => api.get('/especialidades')
export const crearEspecialidad = (data) => api.post('/especialidades', data)
export const actualizarEspecialidad = (id, data) => api.put(`/especialidades/${id}`, data)
export const eliminarEspecialidad = (id) => api.delete(`/especialidades/${id}`)
