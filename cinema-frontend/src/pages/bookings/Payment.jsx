import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const { showtimeId, seats, totalPrice, showtime } = location.state || {};

  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Redirect if no booking data
  useEffect(() => {
    if (!showtimeId || !seats || seats.length === 0) {
      navigate('/movies');
    }
  }, [showtimeId, seats, navigate]);

  const handleMockPayment = async () => {
    if (!showtimeId || seats.length === 0) return;

    setProcessing(true);

    try {
      // Step 1: Create Pending Booking
      const bookingRes = await api.booking.createBooking({
        showtimeId,
        seats,
        totalPrice
      });

      const bookingId = bookingRes.data.data._id;

      // Step 2: Confirm Booking (Mock Payment)
      const confirmRes = await api.booking.confirmBooking(bookingId);

      const { booking, tickets } = confirmRes.data.data;

      // Step 3: Redirect to Ticket page with tickets data
      navigate(`/tickets/${booking._id}`);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (!showtime || !seats) {
    return <div className="text-center py-20">No booking information found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-10">Complete Your Booking</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Booking Summary */}
          <div className="bg-gray-800 rounded-3xl p-8">
            <h2 className="text-2xl font-semibold mb-6">Booking Summary</h2>

            <div className="space-y-6">
              <div>
                <p className="text-gray-400 text-sm">Movie</p>
                <p className="text-xl font-semibold">{showtime.movieId?.title}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-400 text-sm">Date & Time</p>
                  <p className="font-medium">
                    {new Date(showtime.startTime).toLocaleDateString('en-US', {
                      weekday: 'long', month: 'long', day: 'numeric'
                    })}
                  </p>
                  <p className="text-lg font-semibold">
                    {new Date(showtime.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Theater Room</p>
                  <p className="font-medium">{showtime.roomId?.name || 'Auditorium'}</p>
                </div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-3">Selected Seats</p>
                <div className="flex flex-wrap gap-3">
                  {seats.map((seat) => (
                    <div
                      key={seat}
                      className="bg-blue-600 text-white font-mono text-lg px-5 py-2 rounded-2xl"
                    >
                      {seat}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <div className="flex justify-between items-center text-3xl font-bold">
                  <span>Total</span>
                  <span className="text-green-400">${totalPrice}</span>
                </div>
                <p className="text-gray-400 text-right">
                  {seats.length} ticket{seats.length > 1 ? 's' : ''} × ${showtime.price}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Payment Section */}
          <div className="bg-gray-800 rounded-3xl p-8">
            <h2 className="text-2xl font-semibold mb-8">Payment Details</h2>

            <div className="space-y-6">
              <div className="bg-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Payment Method</span>
                  <span className="text-green-400 font-semibold">Mock Payment</span>
                </div>
                <div className="text-center py-8 border border-dashed border-gray-600 rounded-xl">
                  <div className="text-5xl mb-4">💳</div>
                  <p className="text-gray-400">Demo Credit Card</p>
                  <p className="font-mono text-sm mt-2">4242 4242 4242 4242</p>
                </div>
              </div>

              <button
                onClick={handleMockPayment}
                disabled={processing}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 py-5 rounded-2xl text-xl font-bold transition-all duration-200 disabled:opacity-70 flex items-center justify-center gap-3"
              >
                {processing ? (
                  <>
                    <div className="animate-spin h-6 w-6 border-4 border-white border-t-transparent rounded-full"></div>
                    Processing Payment...
                  </>
                ) : (
                  `Pay $${totalPrice} Securely`
                )}
              </button>

              <p className="text-center text-gray-400 text-sm">
                This is a mock payment for demonstration.<br />
                No real money will be charged.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;