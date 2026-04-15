import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api';

const TicketDetail = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTicketData();
  }, [bookingId]);

  const fetchTicketData = async () => {
    setLoading(true);
    try {
      // Fetch user's bookings and find the specific one
      const res = await api.booking.getMyBookings();
      const allBookings = res.data.data || res.data;

      const foundBooking = allBookings.find(b => b._id === bookingId);

      if (!foundBooking) {
        setError('Booking not found');
        return;
      }

      setBooking(foundBooking);

      // In real implementation, you might have a dedicated /tickets/:bookingId endpoint
      // For now, we'll simulate tickets from booking data (you can extend backend later)
      // Assuming tickets are returned or we fetch separately
      const ticketRes = await api.axiosInstance.get(`/tickets/booking/${bookingId}`);
      setTickets(ticketRes.data.data || []);

    } catch (err) {
      console.error(err);
      setError('Failed to load tickets');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-16 w-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-6"></div>
          <p className="text-xl">Loading your tickets...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-500 mb-4">Oops!</h2>
          <p className="text-xl">{error || 'Ticket not found'}</p>
          <Link to="/my-bookings" className="text-blue-400 hover:underline mt-6 inline-block">
            ← Back to My Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">Your Tickets</h1>
            <p className="text-gray-400 mt-2">Booking ID: #{booking._id.slice(-8).toUpperCase()}</p>
          </div>
          <Link
            to="/my-bookings"
            className="text-blue-400 hover:text-blue-500 flex items-center gap-2"
          >
            ← All Bookings
          </Link>
        </div>

        {/* Movie Info */}
        <div className="bg-gray-800 rounded-3xl p-8 mb-10">
          <div className="flex flex-col md:flex-row gap-8">
            <img
              src={booking.showtimeId?.movieId?.posterUrl}
              alt={booking.showtimeId?.movieId?.title}
              className="w-full md:w-64 h-80 object-cover rounded-2xl"
            />

            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-4">
                {booking.showtimeId?.movieId?.title}
              </h2>
              
              <div className="grid grid-cols-2 gap-y-6 text-lg">
                <div>
                  <p className="text-gray-400">Date</p>
                  <p className="font-semibold">
                    {new Date(booking.showtimeId?.startTime).toLocaleDateString('en-US', {
                      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Time</p>
                  <p className="font-semibold">
                    {new Date(booking.showtimeId?.startTime).toLocaleTimeString([], {
                      hour: '2-digit', minute: '2-digit'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Theater</p>
                  <p className="font-semibold">{booking.showtimeId?.roomId?.name || 'Main Auditorium'}</p>
                </div>
                <div>
                  <p className="text-gray-400">Status</p>
                  <span className="inline-block px-5 py-1.5 bg-green-600 text-white rounded-full text-sm font-medium">
                    Confirmed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tickets Grid */}
        <h3 className="text-2xl font-semibold mb-6">Your Seats ({tickets.length})</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tickets.map((ticket, index) => (
            <div
              key={ticket._id || index}
              className="bg-gray-800 rounded-3xl overflow-hidden border border-gray-700"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-sm text-gray-400">Seat</p>
                    <p className="text-5xl font-bold text-blue-400 font-mono">{ticket.seatNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Ticket #{index + 1}</p>
                  </div>
                </div>

                {/* QR Code */}
                <div className="bg-white p-6 rounded-2xl flex justify-center mb-8">
                  <img
                    src={ticket.qrCode}
                    alt={`QR Code for seat ${ticket.seatNumber}`}
                    className="w-64 h-64 object-contain"
                  />
                </div>

                <div className="text-center text-sm text-gray-400">
                  Please present this QR code at the entrance
                </div>
              </div>

              <div className="border-t border-gray-700 bg-gray-900 px-8 py-5 text-center text-xs tracking-widest">
                CINEMABOOK • {new Date().getFullYear()}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/movies"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-2xl font-semibold text-lg transition"
          >
            Book Another Movie
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;