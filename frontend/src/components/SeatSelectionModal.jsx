import React, { useState, useEffect } from 'react';
import { X, MapPin, Calendar, Clock, Ticket, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { theatresAPI, bookingsAPI } from '../services/api';

export const SeatSelectionModal = ({ movie, onClose, onBookingSuccess }) => {
  const { user, openAuthModal } = useAuth();
  
  const [theatres, setTheatres] = useState([]);
  const [selectedTheatre, setSelectedTheatre] = useState(null);
  const [selectedShowTime, setSelectedShowTime] = useState('19:00');
  const [occupiedSeats, setOccupiedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 10;
  const showTimes = ['13:00', '16:00', '19:00', '21:30'];

  // Fetch theatres on load
  useEffect(() => {
    const fetchTheatres = async () => {
      try {
        const res = await theatresAPI.getAll();
        setTheatres(res.data);
        if (res.data.length > 0) {
          setSelectedTheatre(res.data[0]);
        }
      } catch (err) {
        console.error('Failed to load theatres:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTheatres();
  }, []);

  // Fetch occupied seats whenever theatre or showtime changes
  useEffect(() => {
    if (!movie || !selectedTheatre) return;

    const fetchOccupied = async () => {
      try {
        const res = await bookingsAPI.getOccupiedSeats(movie.id, selectedTheatre.id, selectedShowTime);
        setOccupiedSeats(res.data.occupied_seats || []);
      } catch (err) {
        console.error('Failed to load occupied seats:', err);
      }
    };

    fetchOccupied();
    setSelectedSeats([]); // reset selection when showtime/theatre changes
  }, [movie, selectedTheatre, selectedShowTime]);

  const handleSeatClick = (seatCode) => {
    if (occupiedSeats.includes(seatCode)) return;

    if (selectedSeats.includes(seatCode)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatCode));
    } else {
      setSelectedSeats([...selectedSeats, seatCode]);
    }
  };

  const handleConfirmBooking = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    if (selectedSeats.length === 0) {
      setError('Please select at least one seat to proceed.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const showTimeFormatted = `${todayStr}T${selectedShowTime}:00Z`;

      const bookingPayload = {
        movie_id: movie.id,
        theatre_id: selectedTheatre.id,
        seats_booked: selectedSeats.length,
        seat_numbers: selectedSeats,
        show_time: showTimeFormatted,
        amount_paid: selectedSeats.length * movie.price
      };

      const res = await bookingsAPI.createBooking(bookingPayload);
      onBookingSuccess(res.data);
    } catch (err) {
      console.error('Booking failed:', err);
      setError(err.response?.data?.detail || 'Failed to complete booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!movie) return null;

  const totalPrice = selectedSeats.length * movie.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-cinema-card border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl my-6">
        
        {/* Header Action Bar */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4 text-amber-500" />
            <span>Back to Movies</span>
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h2 className="text-2xl font-black text-white">{movie.title}</h2>
            <div className="flex items-center space-x-3 text-xs text-amber-400 mt-1 font-semibold">
              <span>{movie.language}</span>
              <span>•</span>
              <span>{movie.duration_minutes} mins</span>
              <span>•</span>
              <span>₹{movie.price} / ticket</span>
            </div>
          </div>

          {/* Theatre Selector */}
          {theatres.length > 0 && (
            <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              <MapPin className="w-4 h-4 text-amber-500" />
              <select
                value={selectedTheatre?.id || ''}
                onChange={(e) => {
                  const t = theatres.find((x) => x.id === e.target.value);
                  setSelectedTheatre(t);
                }}
                className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
              >
                {theatres.map((t) => (
                  <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                    {t.name} ({t.location})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Showtime Selector */}
        <div className="my-6">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>Select Showtime</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {showTimes.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedShowTime(time)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  selectedShowTime === time
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Cinema Screen Indicator */}
        <div className="my-8 text-center">
          <div className="cinema-screen h-4 w-3/4 mx-auto mb-2" />
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            SCREEN THIS WAY
          </p>
        </div>

        {/* Seat Layout Grid */}
        <div className="flex flex-col items-center gap-2 overflow-x-auto py-2">
          {rows.map((row) => (
            <div key={row} className="flex items-center space-x-2">
              <span className="w-5 text-xs font-mono text-slate-500 font-bold text-center">
                {row}
              </span>
              <div className="flex space-x-1.5 sm:space-x-2">
                {Array.from({ length: seatsPerRow }).map((_, idx) => {
                  const seatNum = idx + 1;
                  const seatCode = `${row}${seatNum}`;
                  const isOccupied = occupiedSeats.includes(seatCode);
                  const isSelected = selectedSeats.includes(seatCode);

                  return (
                    <button
                      key={seatCode}
                      disabled={isOccupied}
                      onClick={() => handleSeatClick(seatCode)}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[11px] font-bold flex items-center justify-center transition-all ${
                        isOccupied
                          ? 'bg-red-950/80 text-red-500/40 border border-red-900/50 cursor-not-allowed'
                          : isSelected
                          ? 'bg-amber-500 text-slate-950 border border-amber-400 shadow-md shadow-amber-500/30 font-extrabold scale-110'
                          : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-amber-500/60 hover:text-white'
                      }`}
                      title={isOccupied ? `Seat ${seatCode} (Booked)` : `Seat ${seatCode}`}
                    >
                      {seatNum}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 text-xs text-slate-400 my-6 pt-4 border-t border-slate-800/80">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-slate-900 border border-slate-800" />
            <span>Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-amber-500 border border-amber-400" />
            <span>Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-red-950 border border-red-900" />
            <span>Sold Out</span>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center space-x-3 text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Booking Summary & Checkout Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <div>
            <p className="text-xs text-slate-400">
              Selected Seats: <span className="font-bold text-amber-400">{selectedSeats.join(', ') || 'None'}</span>
            </p>
            <p className="text-xl font-black text-white mt-0.5">
              Total: ₹{totalPrice}
            </p>
          </div>

          <button
            onClick={handleConfirmBooking}
            disabled={submitting || selectedSeats.length === 0}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Ticket className="w-5 h-5 fill-slate-950" />
            <span>{submitting ? 'Confirming Ticket...' : 'Confirm & Pay'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
