import { useState, useEffect } from 'react';
import api from '../../api';

const ManageShowtimes = () => {
  const [showtimes, setShowtimes] = useState([]);
  const [movies, setMovies] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    movieId: '',
    roomId: '',
    startTime: '',
    endTime: '',
    price: ''
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [showtimesRes, moviesRes, roomsRes] = await Promise.all([
        api.axiosInstance.get('/showtimes'),
        api.movie.getAll({}),
        api.axiosInstance.get('/rooms')   // You may need to adjust this endpoint
      ]);

      setShowtimes(showtimesRes.data.data || []);
      setMovies(moviesRes.data.movies || moviesRes.data.data || []);
      setRooms(roomsRes.data.data || []);
    } catch (err) {
      console.error('Failed to load data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.axiosInstance.post('/showtimes', formData);
      alert('Showtime created successfully!');
      setFormData({ movieId: '', roomId: '', startTime: '', endTime: '', price: '' });
      fetchAllData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create showtime');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this showtime?')) {
      try {
        await api.axiosInstance.delete(`/showtimes/${id}`);
        fetchAllData();
      } catch (err) {
        alert('Failed to delete showtime');
      }
    }
  };

  if (loading) return <div className="p-8 text-white">Loading...</div>;

  return (
    <div className="p-8 bg-gray-950 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-8">Manage Showtimes</h1>

      {/* Create Showtime Form */}
      <div className="bg-gray-900 rounded-3xl p-8 mb-10">
        <h2 className="text-2xl font-semibold mb-6">Create New Showtime</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <select
            value={formData.movieId}
            onChange={(e) => setFormData({ ...formData, movieId: e.target.value })}
            className="bg-gray-800 p-4 rounded-xl"
            required
          >
            <option value="">Select Movie</option>
            {movies.map(movie => (
              <option key={movie._id} value={movie._id}>{movie.title}</option>
            ))}
          </select>

          <select
            value={formData.roomId}
            onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
            className="bg-gray-800 p-4 rounded-xl"
            required
          >
            <option value="">Select Room</option>
            {rooms.map(room => (
              <option key={room._id} value={room._id}>{room.name}</option>
            ))}
          </select>

          <input
            type="datetime-local"
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
            className="bg-gray-800 p-4 rounded-xl"
            required
          />

          <input
            type="datetime-local"
            value={formData.endTime}
            onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
            className="bg-gray-800 p-4 rounded-xl"
            required
          />

          <input
            type="number"
            placeholder="Price ($)"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="bg-gray-800 p-4 rounded-xl"
            required
          />

          <button
            type="submit"
            className="md:col-span-2 bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-semibold text-lg"
          >
            Create Showtime
          </button>
        </form>
      </div>

      {/* Showtimes List */}
      <div className="bg-gray-900 rounded-3xl p-8">
        <h2 className="text-2xl font-semibold mb-6">All Showtimes ({showtimes.length})</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-4">Movie</th>
                <th className="py-4">Room</th>
                <th className="py-4">Start Time</th>
                <th className="py-4">Price</th>
                <th className="py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {showtimes.map((show) => (
                <tr key={show._id} className="border-b border-gray-800 hover:bg-gray-800">
                  <td className="py-4">{show.movieId?.title}</td>
                  <td className="py-4">{show.roomId?.name}</td>
                  <td className="py-4">
                    {new Date(show.startTime).toLocaleString()}
                  </td>
                  <td className="py-4 font-semibold">${show.price}</td>
                  <td className="py-4 text-center">
                    <button
                      onClick={() => handleDelete(show._id)}
                      className="text-red-500 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageShowtimes;