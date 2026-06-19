import api from './axios'

export const listarHorarios = (profesionalId) => api.get(`/horarios/${profesionalId}`)
export const actualizarHorarios = (profesionalId, horarios) => api.put(`/horarios/${profesionalId}`, { horarios })
