import React from 'react';
import { Star, Clock, Ticket, Sparkles } from 'lucide-react';

export const HeroBanner = ({ featuredMovie, onBookNow }) => {
  if (!featuredMovie) return null;

  return (
    <div className="relative w-full rounded-3xl overflow-hidden mb-10 border border-slate-800 shadow-2xl shadow-amber-500/10">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter brightness-75 scale-105 transition-transform duration-700 hover:scale-100"
        style={{ backgroundImage: `url(${featuredMovie.poster_url})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cinema-bg via-cinema-bg/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-cinema-bg via-cinema-bg/70 to-transparent" />

      {/* Content */}
      <div className="relative z-10 p-6 sm:p-10 md:p-14 max-w-2xl">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Featured Blockbuster</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4 drop-shadow-md">
          {featuredMovie.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-slate-300 text-sm mb-6">
          <span className="flex items-center space-x-1.5 bg-amber-500/10 text-amber-400 font-bold px-2.5 py-1 rounded-lg border border-amber-500/20">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{featuredMovie.rating} / 10</span>
          </span>

          <span className="flex items-center space-x-1.5 bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>{featuredMovie.duration_minutes} mins</span>
          </span>

          <span className="bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800 text-slate-300 font-medium">
            {featuredMovie.language}
          </span>

          <div className="flex items-center space-x-1">
            {featuredMovie.genre?.map((g, idx) => (
              <span key={idx} className="bg-slate-800/80 text-xs text-slate-300 px-2.5 py-1 rounded-md">
                {g}
              </span>
            ))}
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-8 line-clamp-3">
          Experience {featuredMovie.title} in breathtaking Dolby Atmos audio and 4K laser projection. Secure your preferred seats in advance with instant ticket confirmation.
        </p>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => onBookNow(featuredMovie)}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-base hover:from-amber-400 hover:to-amber-500 shadow-xl shadow-amber-500/25 transform hover:-translate-y-0.5 transition-all flex items-center space-x-3"
          >
            <Ticket className="w-5 h-5 fill-slate-950" />
            <span>Book Tickets — ₹{featuredMovie.price}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
