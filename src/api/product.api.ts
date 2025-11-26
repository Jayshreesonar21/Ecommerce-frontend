import api from './axios';

export const listProducts = (params?: any) => api.get('/products', { params });
export const createProduct = (form: FormData) => api.post('/products', form, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const updateProduct = (id: string, payload: any) => api.put(`/products/${id}`, payload);
export const deleteProduct = (id: string) => api.delete(`/products/${id}`);
