import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (name: string, email: string, password: string) =>
    api.post('/auth/register', { name, email, password }),
  
  getProfile: () => api.get('/auth/profile'),
};

export const feedbackService = {
  create: (content: string) => api.post('/feedback', { content }),
  getAll: () => api.get('/feedback'),
  addComment: (feedbackId: string, content: string) => 
    api.post(`/feedback/${feedbackId}/comments`, { content }),
  deleteComment: (commentId: string) => api.delete(`/feedback/comments/${commentId}`),
  pinComment: (commentId: string, isPinned: boolean) => 
    api.patch(`/feedback/comments/${commentId}/pin`, { isPinned }),
  deleteFeedback: (feedbackId: string) => api.delete(`/feedback/${feedbackId}`),
  pinFeedback: (feedbackId: string, isPinned: boolean) => 
    api.patch(`/feedback/${feedbackId}/pin`, { isPinned }),
};

export default api;