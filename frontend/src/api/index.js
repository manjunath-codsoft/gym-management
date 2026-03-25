import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('gym_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('gym_token');
      localStorage.removeItem('gym_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

// Users
export const userAPI = {
  getAll: () => api.get('/users'),
  getMembers: () => api.get('/users/members'),
  getTrainers: () => api.get('/users/trainers'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  toggleStatus: (id) => api.patch(`/users/${id}/toggle-status`),
};

// Subscriptions
export const subscriptionAPI = {
  getPlans: () => api.get('/subscriptions/plans'),
  getAllPlans: () => api.get('/subscriptions/plans/all'),
  createPlan: (data) => api.post('/subscriptions/plans', data),
  updatePlan: (id, data) => api.put(`/subscriptions/plans/${id}`, data),
  getAll: () => api.get('/subscriptions'),
  getMemberSubs: (id) => api.get(`/subscriptions/member/${id}`),
  getActiveSub: (id) => api.get(`/subscriptions/member/${id}/active`),
  subscribe: (data) => api.post('/subscriptions', data),
  cancel: (id) => api.patch(`/subscriptions/${id}/cancel`),
  getExpiring: (days = 7) => api.get(`/subscriptions/expiring?days=${days}`),
};

// Diet Plans
export const dietAPI = {
  getAll: () => api.get('/diet-plans'),
  getById: (id) => api.get(`/diet-plans/${id}`),
  getByMember: (id) => api.get(`/diet-plans/member/${id}`),
  getByTrainer: (id) => api.get(`/diet-plans/trainer/${id}`),
  create: (data, trainerId, memberId) => {
    const params = new URLSearchParams();
    if (trainerId) params.append('trainerId', trainerId);
    if (memberId) params.append('memberId', memberId);
    return api.post(`/diet-plans?${params}`, data);
  },
  update: (id, data) => api.put(`/diet-plans/${id}`, data),
  assign: (planId, memberId) => api.patch(`/diet-plans/${planId}/assign/${memberId}`),
  delete: (id) => api.delete(`/diet-plans/${id}`),
};

// Workout Routines
export const workoutAPI = {
  getAll: () => api.get('/workout-routines'),
  getById: (id) => api.get(`/workout-routines/${id}`),
  getByMember: (id) => api.get(`/workout-routines/member/${id}`),
  getByTrainer: (id) => api.get(`/workout-routines/trainer/${id}`),
  create: (data, trainerId, memberId) => {
    const params = new URLSearchParams();
    if (trainerId) params.append('trainerId', trainerId);
    if (memberId) params.append('memberId', memberId);
    return api.post(`/workout-routines?${params}`, data);
  },
  update: (id, data) => api.put(`/workout-routines/${id}`, data),
  assign: (routineId, memberId) => api.patch(`/workout-routines/${routineId}/assign/${memberId}`),
  delete: (id) => api.delete(`/workout-routines/${id}`),
};

// Attendance
export const attendanceAPI = {
  checkIn: (memberId) => api.post(`/attendance/checkin/${memberId}`),
  checkOut: (memberId) => api.patch(`/attendance/checkout/${memberId}`),
  getToday: () => api.get('/attendance/today'),
  getByMember: (id) => api.get(`/attendance/member/${id}`),
};

// Dashboard
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

// Announcements
export const announcementAPI = {
  getActive: () => api.get('/announcements'),
  getAll: () => api.get('/announcements/all'),
  create: (data) => api.post('/announcements', data),
  update: (id, data) => api.put(`/announcements/${id}`, data),
  delete: (id) => api.delete(`/announcements/${id}`),
};

export default api;
