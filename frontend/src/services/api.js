import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Authorization header if JWT token exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// API Service calls
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  signup: (data) => api.post('/auth/signup', data),
  getMe: () => api.get('/auth/me'),
};

export const moviesAPI = {
  getAll: (params) => api.get('/movies', { params }),
  getById: (id) => api.get(`/movies/${id}`),
  create: (data) => api.post('/movies', data),
};

export const theatresAPI = {
  getAll: () => api.get('/theatres'),
  create: (data) => api.post('/theatres', data),
};

export const bookingsAPI = {
  getUserBookings: () => api.get('/bookings'),
  getOccupiedSeats: (movieId, theatreId, showTime) => 
    api.get('/bookings/occupied-seats', { params: { movie_id: movieId, theatre_id: theatreId, show_time: showTime } }),
  createBooking: (data) => api.post('/bookings', data),
  getBookingDetail: (id) => api.get(`/bookings/${id}`),
};

export const statsAPI = {
  getTotalTickets: () => api.get('/stats/total-tickets'),
  getRevenueByMovie: () => api.get('/stats/revenue-by-movie'),
  getTopSelling: () => api.get('/stats/top-selling'),
  getAdminSummary: () => api.get('/stats/admin-summary'),
};

export default api;
