import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const productApi = axios.create({
  baseURL: API_URL,
  // Note: We remove the 'Content-Type': 'application/json' header defaults 
  // so Axios can dynamically set boundaries for binary multipart form uploads.
});

export const getAllProducts = () => productApi.get('/products');
export const getProductById = (id) => productApi.get(`/products/${id}`);

// formData must be an instance of FormData() passed from the component
export const createProduct = (formData) => productApi.post('/products', formData);
export const updateProduct = (id, formData) => productApi.put(`/products/${id}`, formData);

export const deleteProduct = (id) => productApi.delete(`/products/${id}`);