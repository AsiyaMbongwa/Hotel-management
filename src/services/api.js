import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const roomAPI = {
  getAll: () => api.get('/rooms/'),
  getAvailable: () => api.get('/rooms/available/'),
  create: (room) => api.post('/rooms/', room),
  update: (id, room) => api.put(`/rooms/${id}/`, room),
  delete: (id) => api.delete(`/rooms/${id}/`),
};

export const guestAPI = {
  getAll: () => api.get('/guests/'),
  create: (guest) => api.post('/guests/', guest),
  update: (id, guest) => api.put(`/guests/${id}/`, guest),
  delete: (id) => api.delete(`/guests/${id}/`),
};

export const bookingAPI = {
  getAll: () => api.get('/bookings/'),
  create: (booking) => api.post('/bookings/', booking),
  update: (id, booking) => api.put(`/bookings/${id}/`, booking),
  delete: (id) => api.delete(`/bookings/${id}/`),
};

export default api;