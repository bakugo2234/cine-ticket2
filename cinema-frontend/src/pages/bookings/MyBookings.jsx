import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.booking.getMyBookings();
      setBookings(response.data.data || response.data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load your bookings');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8">My Bookings</h1>

        {error && (
          <div className="bg-red-600 text-white p-4 rounded-xl mb-6">{error}</div>
        )}

        {bookings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">You have no bookings yet.</p>
            <Link
              to="/movies"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-semibold"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-gray-800 rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-center"
              >
                <img
                  src={booking.showtimeId?.movieId?.posterUrl}
                  alt={booking.showtimeId?.movieId?.title}
                  className="w-32 h-40 object-cover rounded-2xl"
                />

                <div className="flex-1">
                  <h3 className="text-2xl font-bold">
                    {booking.showtimeId?.movieId?.title}
                  </h3>
                  <p className="text-gray-400 mt-1">
                    {new Date(booking.showtimeId?.startTime).toLocaleDateString('en-US', {
                      weekday: 'long', month: 'long', day: 'numeric'
                    })} •{' '}
                    {new Date(booking.showtimeId?.startTime).toLocaleTimeString([], {
                      hour: '2-digit', minute: '2-digit'
                    })}
                  </p>
                  <p className="mt-2">
                    Seats: <span className="font-mono font-semibold">{booking.seats.join(', ')}</span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-3xl font-bold text-green-400">
                    ${booking.totalPrice}
                  </p>
                  <p className="text-sm text-gray-400">Total</p>

                  <Link
                    to={`/tickets/${booking._id}`}
                    className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl text-sm font-semibold transition"
                  >
                    View Tickets
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;