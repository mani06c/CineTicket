import React from 'react';
import { Star, Clock, Ticket } from 'lucide-react';

export const MovieCard = ({ movie, onBookNow }) => {
  return (
    <div 
      onClick={() => onBookNow(movie)}
      className="group relative bg-cinema-card border border-slate-800/80 rounded-2xl overflow-hidden hover:border-amber-500/60 hover:shadow-2xl hover:shadow-amber-500/15 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      
      {/* Poster Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-900">
        <img
          src={movie.poster_url}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/80 flex items-center space-x-1.5 text-xs font-bold text-amber-400">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{movie.rating}</span>
        </div>

        {/* Language Badge */}
        <div className="absolute top-3 right-3 bg-amber-500/90 text-slate-950 px-2.5 py-1 rounded-lg font-bold text-xs shadow-md">
          {movie.language}
        </div>

        {/* Overlay hover effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-card via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
      </div>

      {/* Movie Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1 mb-1">
            {movie.title}
          </h3>

          <div className="flex items-center space-x-3 text-slate-400 text-xs mb-3">
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{movie.duration_minutes} min</span>
            </span>
            <span>•</span>
            <span className="line-clamp-1">{movie.genre?.join(', ')}</span>
          </div>
        </div>

        {/* Price & CTA Button */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Ticket From</span>
            <span className="text-base font-extrabold text-amber-400">₹{movie.price}</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookNow(movie);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 font-semibold text-xs group-hover:bg-amber-500 group-hover:text-slate-950 transition-all flex items-center space-x-1.5 shadow-md"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Book Now</span>
          </button>
        </div>
      </div>

    </div>
  );
};
