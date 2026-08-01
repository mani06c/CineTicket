import React, { useState } from 'react';
import { Search, Film, Filter } from 'lucide-react';
import { MovieCard } from './MovieCard';

export const MovieGrid = ({ movies, selectedLanguage, onSelectLanguage, searchQuery, onSearchChange, onBookNow }) => {
  const languages = ['All', 'English', 'Hindi', 'Kannada'];

  return (
    <section className="mb-12">
      
      {/* Header Controls: Search & Language Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center space-x-2">
            <Film className="w-6 h-6 text-amber-500" />
            <span>Now Showing</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Explore movies playing in nearby theatres</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          
          {/* Search Box */}
          <div className="relative min-w-[220px]">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search movie or genre..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {/* Language Filter Pills */}
          <div className="flex items-center bg-slate-900/80 p-1 rounded-xl border border-slate-800 space-x-1">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => onSelectLanguage(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedLanguage === lang
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Movies Grid */}
      {movies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onBookNow={onBookNow} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800">
          <Film className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-300">No movies found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            Try adjusting your search criteria or switching language filters.
          </p>
        </div>
      )}

    </section>
  );
};
