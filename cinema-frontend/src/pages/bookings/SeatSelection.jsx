import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api';
import { useAuth } from '../../context/AuthContext';

const SeatSelection = () => {
  const { showtimeId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [showtime, setShowtime] = useState(null);
  const [seatLayout, setSeatLayout] = useState([]);
  const [lockedSeats, setLockedSeats] = useState(new Set());
  const [bookedSeats, setBookedSeats] = useState(new Set());
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);

  const PRICE_PER_TICKET = showtime?.price || 12;

  useEffect(() => {
    fetchShowtimeAndSeats();
  }, [showtimeId]);

  const fetchShowtimeAndSeats = async () => {
    setLoading(true);
    try {
      // Fetch showtime details with populated movie & room
      const res = await api.showtime.getByMovie(''); // We'll adjust this later or create new endpoint if needed
      // For now, assume we fetch showtime directly or extend API
      // Temporary: Fetch showtime (you may need to add GET /showtimes/:id in backend)
      const showtimeRes = await api.axiosInstance.get(`/showtimes/${showtimeId}`);
      
      const data = showtimeRes.data.data || showtimeRes.data;
      setShowtime(data);
      setSeatLayout(data.roomId?.seatLayout || []);
      
      // TODO: Fetch already booked seats (implement in backend later)
      // setBookedSeats(new Set(['A1', 'B5']));
    } catch (err) {
      setError('Failed to load seat map');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Lock seat when selected
  const handleSeatClick = async (seatLabel) => {
    if (bookedSeats.has(seatLabel)) return;

    // If already selected → deselect + release lock
    if (selectedSeats.includes(seatLabel)) {
      try {
        await api.booking.releaseSeat({ showtimeId, seatLabel });
        setSelectedSeats(prev => prev.filter(s => s !== seatLabel));
      } catch (err) {
        console.error('Failed to release seat', err);
      }
      return;
    }

    // Try to lock the seat
    try {
      const res = await api.booking.lockSeat({ showtimeId, seatLabel });
      
      if (res.data.success) {
        setSelectedSeats(prev => [...prev, seatLabel]);
      } else {
        alert(res.data.message || 'Seat is already locked by another user');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to lock seat');
    }
  };

  const isSeatAvailable = (seat) => {
    return seat && 
           !bookedSeats.has(seat) && 
           !lockedSeats.has(seat) && 
           !selectedSeats.includes(seat);
  };

  const isSeatLocked = (seat) => lockedSeats.has(seat) || bookedSeats.has(seat);
  const isSeatSelected = (seat) => selectedSeats.includes(seat);

  useEffect(() => {
    setTotalPrice(selectedSeats.length * PRICE_PER_TICKET);
  }, [selectedSeats, PRICE_PER_TICKET]);

  const proceedToBooking = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }

    navigate('/booking/confirm', {
      state: {
        showtimeId,
        seats: selectedSeats,
        totalPrice,
        showtime
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p>Loading seat map...</p>
        </div>
      </div>
    );
  }

  if (error || !showtime) {
    return <div className="text-center py-20 text-red-500 text-2xl">{error || "Showtime not found"}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-bold">{showtime.movieId?.title}</h1>
            <p className="text-gray-400 mt-2">
              {new Date(showtime.startTime).toLocaleString('en-US', { 
                weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' 
              })} • {showtime.roomId?.name}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-green-400">${PRICE_PER_TICKET}</p>
            <p className="text-sm text-gray-400">per ticket</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="inline-block bg-gray-700 text-sm px-6 py-2 rounded-full mb-6">
                  SCREEN
                </div>
              </div>

              <div className="space-y-3">
                {seatLayout.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-1.5">
                    {row.map((seat, colIndex) => {
                      if (!seat) {
                        return <div key={colIndex} className="w-9 h-9" />; // Aisle
                      }

                      const isSelected = isSeatSelected(seat);
                      const isLockedOrBooked = isSeatLocked(seat);
                      const isAvailable = isSeatAvailable(seat);

                      return (
                        <button
                          key={colIndex}
                          onClick={() => handleSeatClick(seat)}
                          disabled={!isAvailable && !isSelected}
                          className={`w-9 h-9 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center border-2
                            ${isSelected 
                              ? 'bg-blue-600 border-blue-400 text-white scale-110' 
                              : isLockedOrBooked 
                                ? 'bg-red-600/70 border-red-500 cursor-not-allowed text-white/70' 
                                : 'bg-green-600 hover:bg-green-500 border-green-400 text-white'
                            }`}
                        >
                          {seat}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-6 justify-center mt-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-600 rounded"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded"></div>
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-600/70 rounded"></div>
                <span>Locked / Booked</span>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-3xl p-8 sticky top-8">
              <h3 className="text-2xl font-semibold mb-6">Your Selection</h3>

              {selectedSeats.length > 0 ? (
                <>
                  <div className="space-y-3 mb-8">
                    {selectedSeats.map(seat => (
                      <div key={seat} className="flex justify-between items-center bg-gray-700 px-4 py-3 rounded-xl">
                        <span className="font-mono text-lg">Seat {seat}</span>
                        <span className="text-green-400 font-semibold">${PRICE_PER_TICKET}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-700 pt-6">
                    <div className="flex justify-between text-xl">
                      <span>Total</span>
                      <span className="font-bold">${totalPrice}</span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      {selectedSeats.length} ticket{selectedSeats.length > 1 ? 's' : ''}
                    </p>
                  </div>

                  <button
                    onClick={proceedToBooking}
                    className="w-full mt-8 bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-bold text-lg transition"
                  >
                    Proceed to Checkout
                  </button>
                </>
              ) : (
                <p className="text-gray-400 text-center py-12">
                  Select seats from the map
                </p>
              )}

              <button
                onClick={() => navigate(-1)}
                className="w-full mt-4 text-gray-400 hover:text-white py-3 transition"
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;