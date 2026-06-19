import api from './axios'

export const loginApi = (email, password) => api.post('/auth/login', { email, password })
export const registerApi = (data) => api.post('/auth/register', data)
export const getMeApi = () => api.get('/auth/me')
export const changePasswordApi = (oldPassword, newPassword) => api.patch('/auth/change-password', { oldPassword, newPassword })
export const forgotPasswordApi = (email) => api.post('/auth/forgot-password', { email })
export const resetPasswordApi = (token, password) => api.post(`/auth/reset-password/${token}`, { password })
