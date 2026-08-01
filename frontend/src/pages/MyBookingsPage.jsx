import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ticket, Calendar, MapPin, Clock, Film, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { bookingsAPI } from '../services/api';

export const MyBookingsPage = () => {
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserBookings();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchUserBookings = async () => {
    setLoading(true);
    try {
      const res = await bookingsAPI.getUserBookings();
      setBookings(res.data);
    } catch (err) {
      console.error('Failed to fetch user bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto mb-4">
          <Ticket className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Sign in to view your bookings</h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
          Access your confirmed movie tickets, seat assignments, and booking receipts anytime.
        </p>
        <button
          onClick={() => openAuthModal('login')}
          className="px-6 py-3 rounded-xl font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20 transition-all text-sm"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      
      {/* Top Back Navigation */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-semibold mb-6"
      >
        <ArrowLeft className="w-4 h-4 text-amber-500" />
        <span>Back to Movies</span>
      </button>

      {/* Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center space-x-3">
            <Ticket className="w-8 h-8 text-amber-500" />
            <span>My Movie Bookings</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Confirmed tickets tied to <span className="text-amber-400 font-semibold">{user.email}</span>
          </p>
        </div>
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="text-center py-16 text-slate-400">Loading your tickets...</div>
      ) : bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-cinema-card border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-amber-500/40 transition-all shadow-xl"
            >
              {/* Left: Poster & Details */}
              <div className="flex items-center space-x-4 w-full sm:w-auto">
                <div className="w-20 h-28 rounded-2xl bg-slate-900 overflow-hidden flex-shrink-0 border border-slate-800 shadow-md">
                  {b.movie?.poster_url ? (
                    <img src={b.movie.poster_url} alt={b.movie?.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600">
                      <Film className="w-8 h-8" />
                    </div>
                  )}
                </div>

                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-1.5">
                    {b.status || 'Confirmed'}
                  </span>
                  
                  <h3 className="text-xl font-bold text-white line-clamp-1">
                    {b.movie?.title || 'Movie Ticket'}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-2">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      <span>{b.theatre?.name || 'PVR Cinemas'}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{b.show_time?.split('T')[1]?.substring(0, 5) || '19:00'}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Seats & Price badge */}
              <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-800/80">
                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-semibold">Seat Numbers</span>
                  <span className="text-lg font-black text-amber-400">
                    {b.seat_numbers?.join(', ')}
                  </span>
                </div>

                <div className="text-right sm:mt-3">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-semibold">Amount Paid</span>
                  <span className="text-base font-extrabold text-white">₹{b.amount_paid}</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800">
          <Ticket className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-300">No bookings found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            You haven't booked any movie tickets yet. Browse our movies list and book your seat!
          </p>
        </div>
      )}

    </div>
  );
};
