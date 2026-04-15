import axiosInstance from './axiosInstance';

export const authAPI = {
  register: (data) => axiosInstance.post('/auth/register', data),
  login: (data) => axiosInstance.post('/auth/login', data),
};

export const movieAPI = {
  getAll: (params) => axiosInstance.get('/movies', { params }),
  getById: (id) => axiosInstance.get(`/movies/${id}`),
};

export const showtimeAPI = {
  getByMovie: (movieId) => axiosInstance.get(`/showtimes?movieId=${movieId}`),
};

export const bookingAPI = {
  lockSeat: (data) => axiosInstance.post('/bookings/lock-seat', data),
  createBooking: (data) => axiosInstance.post('/bookings', data),
  confirmBooking: (id) => axiosInstance.post(`/bookings/${id}/confirm`),
  getMyBookings: () => axiosInstance.get('/bookings/my-bookings'),
};

export default {
  auth: authAPI,
  movie: movieAPI,
  showtime: showtimeAPI,
  booking: bookingAPI,
};