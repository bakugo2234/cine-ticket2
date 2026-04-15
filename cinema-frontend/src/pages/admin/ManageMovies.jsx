import { useState, useEffect } from 'react';
import api from '../../api';

const ManageMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    releaseDate: '',
    posterUrl: '',
    trailerUrl: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await api.movie.getAll({});
      setMovies(res.data.movies || res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.axiosInstance.put(`/movies/${editingId}`, formData);
      } else {
        await api.axiosInstance.post('/movies', formData);
      }
      fetchMovies();
      resetForm();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save movie');
    }
  };

  const handleEdit = (movie) => {
    setFormData({
      title: movie.title,
      description: movie.description,
      duration: movie.duration,
      releaseDate: movie.releaseDate.split('T')[0],
      posterUrl: movie.posterUrl,
      trailerUrl: movie.trailerUrl
    });
    setEditingId(movie._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this movie?')) {
      try {
        await api.axiosInstance.delete(`/movies/${id}`);
        fetchMovies();
      } catch (err) {
        alert('Failed to delete movie');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '', description: '', duration: '', releaseDate: '', posterUrl: '', trailerUrl: ''
    });
    setEditingId(null);
  };

  return (
    <div className="p-8 bg-gray-950 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-8">Manage Movies</h1>

      {/* Add/Edit Form */}
      <div className="bg-gray-900 rounded-3xl p-8 mb-10">
        <h2 className="text-2xl font-semibold mb-6">{editingId ? 'Edit Movie' : 'Add New Movie'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" placeholder="Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required className="bg-gray-800 p-4 rounded-xl" />
          <input type="number" placeholder="Duration (minutes)" value={formData.duration} onChange={(e) => setFormData({...formData, duration: e.target.value})} required className="bg-gray-800 p-4 rounded-xl" />
          <input type="date" value={formData.releaseDate} onChange={(e) => setFormData({...formData, releaseDate: e.target.value})} required className="bg-gray-800 p-4 rounded-xl" />
          <input type="text" placeholder="Poster URL" value={formData.posterUrl} onChange={(e) => setFormData({...formData, posterUrl: e.target.value})} required className="bg-gray-800 p-4 rounded-xl" />
          <input type="text" placeholder="Trailer URL (YouTube)" value={formData.trailerUrl} onChange={(e) => setFormData({...formData, trailerUrl: e.target.value})} className="bg-gray-800 p-4 rounded-xl md:col-span-2" />
          <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required className="bg-gray-800 p-4 rounded-xl md:col-span-2 h-32" />

          <div className="md:col-span-2 flex gap-4">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-semibold">
              {editingId ? 'Update Movie' : 'Add Movie'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="flex-1 bg-gray-700 hover:bg-gray-600 py-4 rounded-2xl font-semibold">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Movies List */}
      <div className="bg-gray-900 rounded-3xl p-8">
        <h2 className="text-2xl font-semibold mb-6">All Movies ({movies.length})</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4">Poster</th>
                <th className="text-left py-4">Title</th>
                <th className="text-left py-4">Duration</th>
                <th className="text-left py-4">Release Date</th>
                <th className="text-center py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.map(movie => (
                <tr key={movie._id} className="border-b border-gray-800 hover:bg-gray-800">
                  <td className="py-4">
                    <img src={movie.posterUrl} alt={movie.title} className="w-16 h-24 object-cover rounded" />
                  </td>
                  <td className="py-4 font-medium">{movie.title}</td>
                  <td className="py-4">{movie.duration} min</td>
                  <td className="py-4">{new Date(movie.releaseDate).toLocaleDateString()}</td>
                  <td className="py-4 text-center space-x-3">
                    <button onClick={() => handleEdit(movie)} className="text-blue-400 hover:text-blue-500">Edit</button>
                    <button onClick={() => handleDelete(movie._id)} className="text-red-400 hover:text-red-500">Delete</button>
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

export default ManageMovies;