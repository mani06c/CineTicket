import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Film, Ticket, LayoutDashboard, LogIn, LogOut, User, Sparkles, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const Navbar = () => {
  const { user, logout, openAuthModal } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-cinema-border bg-cinema-bg/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-600 to-red-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-amber-500 via-amber-400 to-red-500 bg-clip-text text-transparent">
              CINE<span className="text-cinema-text">TICKET</span>
            </span>
            <p className="text-[10px] text-amber-500/80 font-mono font-semibold tracking-widest uppercase -mt-1">
              Cinema Booking Engine
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-2 bg-cinema-cardSubtle/60 p-1.5 rounded-full border border-cinema-border">
          <Link
            to="/"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
              isActive('/') 
                ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20' 
                : 'text-cinema-muted hover:text-cinema-text hover:bg-cinema-cardSubtle'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Movies</span>
          </Link>

          <Link
            to="/my-bookings"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
              isActive('/my-bookings') 
                ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20' 
                : 'text-cinema-muted hover:text-cinema-text hover:bg-cinema-cardSubtle'
            }`}
            onClick={(e) => {
              if (!user) {
                e.preventDefault();
                openAuthModal('login');
              }
            }}
          >
            <Ticket className="w-4 h-4" />
            <span>My Bookings</span>
          </Link>

          <Link
            to="/admin"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
              isActive('/admin') 
                ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20' 
                : 'text-cinema-muted hover:text-cinema-text hover:bg-cinema-cardSubtle'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Admin Analytics</span>
          </Link>
        </nav>

        {/* Right Section: Theme Toggle & User Auth Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-cinema-cardSubtle border border-cinema-border text-amber-400 hover:text-amber-300 hover:scale-105 transition-all shadow-sm"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400 fill-amber-400/20 animate-spin-slow" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-500 fill-indigo-500/20" />
            )}
          </button>

          {user ? (
            <div className="flex items-center space-x-3 bg-cinema-cardSubtle px-3.5 py-1.5 rounded-full border border-cinema-border">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-red-500 flex items-center justify-center font-bold text-slate-950 text-sm">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="hidden sm:block text-left pr-2">
                <p className="text-xs font-semibold text-cinema-text">{user.name}</p>
                <p className="text-[10px] text-cinema-muted">{user.email}</p>
              </div>
              <button
                onClick={logout}
                title="Sign out"
                className="p-1.5 rounded-full text-cinema-muted hover:text-red-500 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => openAuthModal('login')}
                className="px-4 py-2 rounded-xl text-sm font-medium text-cinema-muted hover:text-cinema-text transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => openAuthModal('signup')}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-md shadow-amber-500/20 transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Sign Up</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
