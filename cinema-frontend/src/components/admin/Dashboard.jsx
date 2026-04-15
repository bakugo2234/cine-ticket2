import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../../api';

const COLORS = ['#3b82f6', '#22c55e', '#eab308'];

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalShowtimes: 0,
    totalBookings: 0,
    totalRevenue: 0
  });
  const [revenueData, setRevenueData] = useState([]);
  const [statusData, setStatusData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Mock data for demo (replace with real API calls later)
      setStats({
        totalMovies: 24,
        totalShowtimes: 87,
        totalBookings: 342,
        totalRevenue: 12480
      });

      setRevenueData([
        { name: 'Mon', revenue: 2400 },
        { name: 'Tue', revenue: 1398 },
        { name: 'Wed', revenue: 3800 },
        { name: 'Thu', revenue: 2900 },
        { name: 'Fri', revenue: 5200 },
        { name: 'Sat', revenue: 6800 },
        { name: 'Sun', revenue: 4500 },
      ]);

      setStatusData([
        { name: 'Now Showing', value: 14, color: '#22c55e' },
        { name: 'Coming Soon', value: 10, color: '#eab308' },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 bg-gray-950 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-8">Dashboard Overview</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gray-900 rounded-3xl p-6">
          <p className="text-gray-400">Total Movies</p>
          <p className="text-5xl font-bold mt-4">{stats.totalMovies}</p>
        </div>
        <div className="bg-gray-900 rounded-3xl p-6">
          <p className="text-gray-400">Active Showtimes</p>
          <p className="text-5xl font-bold mt-4">{stats.totalShowtimes}</p>
        </div>
        <div className="bg-gray-900 rounded-3xl p-6">
          <p className="text-gray-400">Bookings Today</p>
          <p className="text-5xl font-bold mt-4">{stats.totalBookings}</p>
        </div>
        <div className="bg-gray-900 rounded-3xl p-6">
          <p className="text-gray-400">Total Revenue</p>
          <p className="text-5xl font-bold mt-4 text-green-400">${stats.totalRevenue}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-gray-900 rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Weekly Revenue</h2>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={revenueData}>
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="revenue" fill="#3b82f6" radius={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Pie Chart */}
        <div className="bg-gray-900 rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Movie Status</h2>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;