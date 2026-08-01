const { spawn } = require('child_process');
const path = require('path');

console.log('--------------------------------------------------');
console.log('🎬 Starting Movie Ticket Booking System...');
console.log('--------------------------------------------------');
console.log('📡 FastAPI Backend:  http://localhost:8000');
console.log('💻 React Frontend:   http://localhost:5173');
console.log('--------------------------------------------------\n');

// Start FastAPI Backend
const backend = spawn('python -m uvicorn main:app --reload --port 8000 --app-dir backend', {
  stdio: 'inherit',
  shell: true,
  cwd: __dirname
});

// Start React Vite Frontend
const frontend = spawn('npm run dev --prefix frontend', {
  stdio: 'inherit',
  shell: true,
  cwd: __dirname
});

// Graceful cleanup on Ctrl+C / kill signals
const cleanup = () => {
  console.log('\n🛑 Shutting down backend and frontend server processes...');
  if (backend && !backend.killed) backend.kill('SIGINT');
  if (frontend && !frontend.killed) frontend.kill('SIGINT');
  process.exit(0);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', cleanup);
