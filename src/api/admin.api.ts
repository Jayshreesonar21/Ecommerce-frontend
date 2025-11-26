import api from './axios';
export const getDashboard = (filter: 'today'|'thisMonth'|'lastMonth'|'thisYear') =>
  api.get('/admin/dashboard', { params: { filter }});
export const getUsersByRole = (role: string) => api.get('/admin/users', { params: { role }});
export const getAllProducts = () => api.get('/admin/products');
export const getAllOrders = () => api.get('/admin/orders');
