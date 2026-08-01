import React from 'react';
import { X, CheckCircle2, Ticket, Calendar, MapPin, Film, Download, Share2 } from 'lucide-react';

export const BookingConfirmationModal = ({ booking, movie, onClose }) => {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-cinema-card border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-2xl shadow-amber-500/20 text-center">
        
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-500 text-amber-400 flex items-center justify-center mx-auto mb-4 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h3 className="text-2xl font-black text-white">Booking Confirmed!</h3>
        <p className="text-xs text-slate-400 mt-1 mb-6">
          Your ticket reservation has been successfully registered.
        </p>

        {/* Ticket Summary Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-left space-y-3 relative overflow-hidden mb-6">
          
          {/* Decorative notches */}
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cinema-card border-r border-slate-800" />
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cinema-card border-l border-slate-800" />

          <div className="flex items-center space-x-3 pb-3 border-b border-slate-800/80">
            <div className="w-10 h-14 rounded-lg bg-slate-800 overflow-hidden flex-shrink-0">
              {movie?.poster_url && (
                <img src={movie.poster_url} alt="poster" className="w-full h-full object-cover" />
              )}
            </div>
            <div>
              <h4 className="font-bold text-white text-base line-clamp-1">{movie?.title || 'Movie Ticket'}</h4>
              <p className="text-xs text-amber-400 font-semibold">{movie?.language || 'English'}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Booking ID</span>
              <span className="font-mono text-slate-200 font-bold">{booking.id?.substring(0, 10) || 'BK-1002'}</span>
            </div>

            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Seats</span>
              <span className="font-bold text-amber-400">{booking.seat_numbers?.join(', ')}</span>
            </div>

            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Showtime</span>
              <span className="text-slate-200 font-semibold">{booking.show_time?.split('T')[1]?.substring(0, 5) || '19:00'}</span>
            </div>

            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Amount Paid</span>
              <span className="text-slate-200 font-bold text-sm">₹{booking.amount_paid}</span>
            </div>
          </div>

          {/* Fake Barcode styling */}
          <div className="pt-4 border-t border-slate-800/80 text-center">
            <div className="h-10 bg-slate-950 rounded-lg p-2 flex items-center justify-center space-x-1 opacity-80">
              {Array.from({ length: 28 }).map((_, i) => (
                <div 
                  key={i} 
                  className="h-full bg-slate-300" 
                  style={{ width: `${(i % 3) + 1}px` }} 
                />
              ))}
            </div>
            <p className="text-[9px] font-mono text-slate-600 tracking-widest mt-1">CINETICKET-{booking.id?.substring(0, 8).toUpperCase()}</p>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20 transition-all text-sm"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
