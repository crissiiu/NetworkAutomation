import { api } from '@shared/api/axios';

export const authApi = {
  login: (data: any) => api.post('/auth/login', data),
  register: (data: any) => api.post('/auth/register', data),
  forgotPassword: (data: any) => api.post('/auth/forgot-password', data),
};
