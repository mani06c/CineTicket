import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  DollarSign, 
  Ticket, 
  Trophy, 
  Film, 
  Plus, 
  RefreshCw,
  TrendingUp,
  Building2,
  Users,
  ArrowLeft
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { statsAPI } from '../services/api';
import { AddMovieModal } from '../components/AddMovieModal';

export const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAddMovieModalOpen, setIsAddMovieModalOpen] = useState(false);

  useEffect(() => {
    fetchAdminSummary();
  }, []);

  const fetchAdminSummary = async () => {
    setLoading(true);
    try {
      const res = await statsAPI.getAdminSummary();
      setSummary(res.data);
    } catch (err) {
      console.error('Failed to fetch admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieAdded = () => {
    fetchAdminSummary();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-400">
        <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-amber-500" />
        <p className="text-sm font-semibold">Running MongoDB Aggregation Pipelines...</p>
      </div>
    );
  }

  const BAR_COLORS = ['#f59e0b', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Top Back Navigation */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-semibold mb-6"
      >
        <ArrowLeft className="w-4 h-4 text-amber-500" />
        <span>Back to Movies</span>
      </button>

      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center space-x-3">
            <LayoutDashboard className="w-8 h-8 text-amber-500" />
            <span>Admin Analytics & Operations</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time pipeline metrics powered by MongoDB <code className="text-amber-400 font-mono">$group</code>, <code className="text-amber-400 font-mono">$lookup</code>, and <code className="text-amber-400 font-mono">$sum</code>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={fetchAdminSummary}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all"
            title="Refresh statistics"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsAddMovieModalOpen(true)}
            className="px-4 py-2.5 rounded-xl font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20 transition-all text-xs flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Movie</span>
          </button>
        </div>
      </div>

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        
        {/* Total Revenue */}
        <div className="bg-cinema-card border border-slate-800 rounded-3xl p-5 flex items-center justify-between shadow-xl">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Revenue</span>
            <span className="text-2xl font-black text-white mt-1 block">
              ₹{summary?.total_revenue?.toLocaleString() || 0}
            </span>
            <span className="text-[10px] text-emerald-400 flex items-center space-x-1 mt-1 font-semibold">
              <TrendingUp className="w-3 h-3" />
              <span>Confirmed Bookings</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Total Tickets Sold */}
        <div className="bg-cinema-card border border-slate-800 rounded-3xl p-5 flex items-center justify-between shadow-xl">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Tickets Sold</span>
            <span className="text-2xl font-black text-white mt-1 block">
              {summary?.total_tickets || 0}
            </span>
            <span className="text-[10px] text-slate-500 mt-1 block">Across all venues</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
            <Ticket className="w-6 h-6" />
          </div>
        </div>

        {/* Active Movies */}
        <div className="bg-cinema-card border border-slate-800 rounded-3xl p-5 flex items-center justify-between shadow-xl">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Catalog Movies</span>
            <span className="text-2xl font-black text-white mt-1 block">
              {summary?.movie_count || 0}
            </span>
            <span className="text-[10px] text-slate-500 mt-1 block">{summary?.theatre_count || 0} active theatres</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
            <Film className="w-6 h-6" />
          </div>
        </div>

        {/* Top Selling Movie Card */}
        <div className="bg-cinema-card border border-amber-500/30 rounded-3xl p-5 flex items-center justify-between shadow-xl shadow-amber-500/5">
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block flex items-center space-x-1">
              <Trophy className="w-3 h-3" />
              <span>Top Blockbuster</span>
            </span>
            <span className="text-lg font-extrabold text-white mt-1 block line-clamp-1">
              {summary?.top_selling?.title || 'N/A'}
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 block font-mono">
              {summary?.top_selling?.tickets_sold || 0} tickets sold
            </span>
          </div>
          {summary?.top_selling?.poster_url && (
            <div className="w-10 h-14 rounded-lg bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-700">
              <img src={summary.top_selling.poster_url} alt="poster" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

      </div>

      {/* Chart Section: Revenue by Movie */}
      <div className="bg-cinema-card border border-slate-800 rounded-3xl p-6 mb-10 shadow-2xl">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <span>Revenue by Movie Breakdown</span>
          </h2>
          <p className="text-xs text-slate-400">
            Calculated via MongoDB <code className="text-amber-400 font-mono">$group: &#123; _id: "$movie_id", revenue: &#123; $sum: "$amount_paid" &#125; &#125;</code>
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={summary?.revenue_by_movie || []} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f293d" vertical={false} />
              <XAxis dataKey="title" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={(val) => `₹${val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                formatter={(val) => [`₹${val}`, 'Revenue']}
              />
              <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                {(summary?.revenue_by_movie || []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bookings Ledger Table */}
      <div className="bg-cinema-card border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Ticket className="w-5 h-5 text-amber-500" />
            <span>System Bookings Ledger</span>
          </h2>
          <p className="text-xs text-slate-400">
            All user bookings joined with movie titles & posters via MongoDB <code className="text-amber-400 font-mono">$lookup</code>
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] uppercase font-bold tracking-wider text-slate-400">
                <th className="py-3 px-4">Movie</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Seats</th>
                <th className="py-3 px-4">Showtime</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs">
              {(summary?.all_bookings || []).map((b) => (
                <tr key={b.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white flex items-center space-x-3">
                    <div className="w-8 h-11 bg-slate-900 rounded overflow-hidden flex-shrink-0 border border-slate-800">
                      {b.movie?.poster_url && (
                        <img src={b.movie.poster_url} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-white line-clamp-1">{b.movie?.title || 'Movie'}</p>
                      <p className="text-[10px] text-amber-400">{b.movie?.language}</p>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 font-medium">
                    {b.user_name || 'Customer'}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-amber-400">
                    {b.seat_numbers?.join(', ')}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">
                    {b.show_time?.split('T')[1]?.substring(0, 5) || '19:00'}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-white">
                    ₹{b.amount_paid}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {b.status || 'confirmed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Movie Modal */}
      <AddMovieModal
        isOpen={isAddMovieModalOpen}
        onClose={() => setIsAddMovieModalOpen(false)}
        onMovieAdded={handleMovieAdded}
      />

    </div>
  );
};
