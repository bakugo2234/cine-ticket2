import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
  return (
    <div className="w-72 bg-gray-900 border-r border-gray-800 p-6">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">A</div>
        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
      </div>

      <nav className="space-y-2">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-5 py-4 rounded-2xl transition ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`
          }
        >
          📊 Dashboard
        </NavLink>
        <NavLink
          to="/admin/movies"
          className={({ isActive }) =>
            `flex items-center gap-3 px-5 py-4 rounded-2xl transition ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`
          }
        >
          🎥 Manage Movies
        </NavLink>
        <NavLink
          to="/admin/showtimes"
          className={({ isActive }) =>
            `flex items-center gap-3 px-5 py-4 rounded-2xl transition ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`
          }
        >
          📅 Manage Showtimes
        </NavLink>
      </nav>
    </div>
  );
};

export default AdminSidebar;