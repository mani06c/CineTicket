import React, { useState, useEffect } from 'react';
import { moviesAPI } from '../services/api';
import { HeroBanner } from '../components/HeroBanner';
import { MovieGrid } from '../components/MovieGrid';
import { SeatSelectionModal } from '../components/SeatSelectionModal';
import { BookingConfirmationModal } from '../components/BookingConfirmationModal';

export const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedMovieForBooking, setSelectedMovieForBooking] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, [selectedLanguage, searchQuery]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedLanguage !== 'All') params.language = selectedLanguage;
      if (searchQuery) params.search = searchQuery;

      const res = await moviesAPI.getAll(params);
      setMovies(res.data);
    } catch (err) {
      console.error('Failed to fetch movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (movie) => {
    setSelectedMovieForBooking(movie);
  };

  const handleBookingSuccess = (booking) => {
    setSelectedMovieForBooking(null);
    setConfirmedBooking(booking);
  };

  const featuredMovie = movies.length > 0 ? movies[0] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Featured Banner */}
      {!searchQuery && selectedLanguage === 'All' && featuredMovie && (
        <HeroBanner featuredMovie={featuredMovie} onBookNow={handleBookNow} />
      )}

      {/* Main Movies Grid */}
      <MovieGrid
        movies={movies}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onBookNow={handleBookNow}
      />

      {/* Seat Selection Modal */}
      {selectedMovieForBooking && (
        <SeatSelectionModal
          movie={selectedMovieForBooking}
          onClose={() => setSelectedMovieForBooking(null)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

      {/* Booking Confirmation Receipt */}
      {confirmedBooking && (
        <BookingConfirmationModal
          booking={confirmedBooking}
          movie={movies.find((m) => m.id === confirmedBooking.movie_id) || selectedMovieForBooking}
          onClose={() => setConfirmedBooking(null)}
        />
      )}

    </div>
  );
};
