import api from './axios';

export const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const register = async (formData) => {
  const { data } = await api.post('/auth/register', formData);
  return data;
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

export const changePassword = async (formData) => {
  const { data } = await api.patch('/auth/change-password', formData);
  return data;
};
