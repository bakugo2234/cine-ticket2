import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar.jsx';

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-950">
      <AdminSidebar />
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;