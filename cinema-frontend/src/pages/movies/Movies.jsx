import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // 'now-showing' or 'coming-soon'

  useEffect(() => {
    fetchMovies();
  }, [statusFilter]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (searchTerm) params.search = searchTerm;

      const response = await api.movie.getAll(params);
      setMovies(response.data.movies || response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies();
  };

  const getStatusBadge = (movie) => {
    const today = new Date();
    const releaseDate = new Date(movie.releaseDate);
    const isNowShowing = releaseDate <= today;

    return isNowShowing ? (
      <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
        Now Showing
      </span>
    ) : (
      <span className="px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">
        Coming Soon
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-4xl font-bold text-gray-900">Movies</h1>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <form onSubmit={handleSearch} className="flex-1">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </form>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Movies</option>
              <option value="now-showing">Now Showing</option>
              <option value="coming-soon">Coming Soon</option>
            </select>
          </div>
        </div>

        {/* Movies Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <div
                key={movie._id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    {getStatusBadge(movie)}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-xl line-clamp-2 mb-2">{movie.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                    {movie.description}
                  </p>

                  <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <span>{movie.duration} mins</span>
                    <span>{new Date(movie.releaseDate).getFullYear()}</span>
                  </div>

                  <Link
                    to={`/movies/${movie._id}`}
                    className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
                  >
                    View Details & Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && movies.length === 0 && (
          <div className="text-center py-20 text-gray-500 text-xl">
            No movies found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;