import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-cinema-bg text-cinema-text transition-colors duration-300">
            
            {/* Header Navigation */}
            <Navbar />

            {/* Main View routes */}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/my-bookings" element={<MyBookingsPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
              </Routes>
            </main>

            {/* Footer */}
            <footer className="glass-panel border-t border-cinema-border py-6 text-center text-xs text-cinema-muted mt-12 transition-colors duration-300">
              <p>© 2026 CineTicket Booking System. Built with FastAPI, Motor MongoDB, and React.</p>
            </footer>

            {/* Authentication Modal */}
            <AuthModal />

          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
