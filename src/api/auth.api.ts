import api from './axios';

export const login = (payload: { email: string; password: string }) =>
  api.post('/auth/login', payload);

export const register = (payload: { name: string; email: string; password: string; roleName: string }) =>
  api.post('/auth/register', payload);
