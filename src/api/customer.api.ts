import api from './axios';
export const addToCart = (payload: { productId: string; quantity: number }) => api.post('/customer/cart', payload);
export const getCart = () => api.get('/customer/cart');
export const removeCartItem = (id: string) => api.delete(`/customer/cart/${id}`);
export const checkout = () => api.post('/customer/cart/checkout');
