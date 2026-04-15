import { useLocation, Link } from 'react-router-dom';

const Tickets = () => {
  const location = useLocation();
  const { tickets, booking } = location.state || {};

  if (!tickets || tickets.length === 0) {
    return <div className="text-center py-20 text-2xl">No tickets found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-10">
          <div className="inline-block bg-green-500 text-white text-6xl w-24 h-24 rounded-full flex items-center justify-center mb-6">
            ✓
          </div>
          <h1 className="text-5xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-green-400 text-xl">Your tickets have been generated successfully.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tickets.map((ticket, index) => (
            <div key={index} className="bg-gray-800 rounded-3xl p-8 text-left">
              <h3 className="text-xl font-semibold mb-4">Ticket #{index + 1}</h3>
              <div className="space-y-3 mb-8">
                <p><strong>Seat:</strong> {ticket.seatNumber}</p>
                <p><strong>Movie:</strong> {ticket.showtimeId?.movieId?.title}</p>
                <p><strong>Date:</strong> {new Date(ticket.showtimeId?.startTime).toLocaleDateString()}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl">
                <img 
                  src={ticket.qrCode} 
                  alt="QR Code" 
                  className="mx-auto bg-white p-3 rounded-xl"
                />
              </div>

              <p className="text-center text-xs text-gray-400 mt-4">Scan at the entrance</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex gap-4 justify-center">
          <Link
            to="/my-bookings"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-semibold"
          >
            View All Bookings
          </Link>
          <Link
            to="/movies"
            className="bg-gray-700 hover:bg-gray-600 px-8 py-4 rounded-2xl font-semibold"
          >
            Browse More Movies
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Tickets;