import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth endpoints
export const authAPI = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getMe: () => api.get('/user/v1/me'),
}

// Task endpoints
export const taskAPI = {
  create: (title, description, priority) =>
    api.post('/tasks/v1/tasks', { title, description, priority }),
  getAll: () => api.get('/tasks/v1/tasks'),
  getById: (id) => api.get(`/tasks/v1/tasks/${id}`),
  update: (id, data) =>
    api.put(`/tasks/v1/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/v1/tasks/${id}`),
  getStats: () => api.get('/tasks/v1/stats'),
}

export default api
