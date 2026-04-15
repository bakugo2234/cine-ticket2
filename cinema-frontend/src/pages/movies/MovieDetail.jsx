import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMovieDetail();
  }, [id]);

  const fetchMovieDetail = async () => {
    setLoading(true);
    try {
      const [movieRes, showtimeRes] = await Promise.all([
        api.movie.getById(id),
        api.showtime.getByMovie(id)
      ]);

      setMovie(movieRes.data.data || movieRes.data);
      setShowtimes(showtimeRes.data.data || showtimeRes.data);
    } catch (err) {
      setError('Failed to load movie details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const extractYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (error || !movie) {
    return <div className="text-center py-20 text-red-600 text-2xl">{error || 'Movie not found'}</div>;
  }

  const youtubeId = movie.trailerUrl ? extractYouTubeId(movie.trailerUrl) : null;

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{movie.title}</h1>
            <div className="flex items-center gap-4 text-lg mb-6">
              <span>{movie.duration} minutes</span>
              <span>•</span>
              <span>{new Date(movie.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed">{movie.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Trailer */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-semibold mb-6">Official Trailer</h2>
            {youtubeId ? (
              <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  title="Movie Trailer"
                  allowFullScreen
                />
              </div>
            ) : (
              <p className="text-gray-400">Trailer not available</p>
            )}
          </div>

          {/* Showtimes */}
          <div>
            <h2 className="text-3xl font-semibold mb-6">Showtimes</h2>
            {showtimes.length > 0 ? (
              <div className="space-y-4">
                {showtimes.map((show) => (
                  <div
                    key={show._id}
                    className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-700 transition cursor-pointer"
                    onClick={() => navigate(`/seat-selection/${show._id}`)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-2xl font-bold">
                          {new Date(show.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-gray-400 mt-1">
                          {new Date(show.startTime).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-400">${show.price}</p>
                        <p className="text-sm text-gray-400">per ticket</p>
                      </div>
                    </div>
                    <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition">
                      Select Seats
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 py-8">No showtimes available yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;