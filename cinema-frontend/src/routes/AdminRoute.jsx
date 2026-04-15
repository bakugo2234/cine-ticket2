import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;

  // For demo: Allow any logged-in user as admin
  // In production: Check user.role === 'admin'
  const isAdmin = user; // Change to user?.role === 'admin' later

  return isAdmin ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AdminRoute;