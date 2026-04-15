import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/common/ProtectedRoute';

import Navbar from '../components/common/Navbar';
import Home from '../pages/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Movies from '../pages/movies/Movies';
import MovieDetail from '../pages/movies/MovieDetail';
import MyBookings from '../pages/bookings/MyBookings';
import SeatSelection from '../pages/bookings/SeatSelection';
import Payment from '../pages/bookings/Payment';
import Tickets from '../pages/bookings/Tickets';
import TicketDetail from '../pages/bookings/TicketDetail';

import AdminRoute from './AdminRoute';
import AdminLayout from '../components/admin/AdminLayout';
import Dashboard from '../components/admin/Dashboard';
import ManageMovies from '../pages/admin/ManageMovies';
import ManageShowtimes from '../pages/admin/ManageShowtimes';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/seat-selection/:showtimeId" element={<SeatSelection />} />
          <Route path="/booking/confirm" element={<Payment />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/tickets/:bookingId" element={<TicketDetail />} />
          

          {/* Protected Routes */}
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
<Route element={<AdminRoute />}>
  <Route element={<AdminLayout />}>
    <Route path="/admin" element={<Dashboard />} />
    <Route path="/admin/movies" element={<ManageMovies />} />
    <Route path="/admin/showtimes" element={<ManageShowtimes />} />
  </Route>
</Route>

          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default AppRouter;