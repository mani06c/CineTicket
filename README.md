# 🎬 Movie Ticket Booking System — Unified Full-Stack Project

A single, unified full-stack Movie Ticket Booking Application combining **FastAPI**, **MongoDB (Motor async driver)**, **JWT Authentication**, and **React (Vite + Tailwind CSS + Recharts + Lucide Icons)** into one seamless project served under a single localhost port (**http://localhost:8000**).

---

## 📍 Single Project Root Path

```
c:\Users\Mani\.gemini\antigravity-ide\scratch\movie_booking_app
```

---

## 📁 Clean Unified Directory Structure

```
movie_booking_app/
├── backend/                    # FastAPI Server & Database Engine
│   ├── main.py                 # Main unified server (Serves API & Frontend React Build)
│   ├── database.py             # Motor Async MongoDB Connection Helper
│   ├── seed_db.py              # Script to seed sample movies, theatres, users & bookings
│   ├── requirements.txt        # Python Dependencies (FastAPI, Motor, Bcrypt, PyJWT, Email-Validator)
│   ├── .env                    # Environment config (MONGO_URI, DB_NAME, JWT_SECRET)
│   ├── auth/                   # Password Hashing (Bcrypt) & JWT Security Handler
│   ├── models/                 # Pydantic Schemas (User, Movie, Theatre, Booking)
│   └── routes/                 # FastAPI REST Endpoints (/auth, /movies, /theatres, /bookings, /stats)
│
└── frontend/                   # React Single-Page Application (SPA)
    ├── package.json            # React & Vite Dependencies
    ├── dist/                   # Production Build Output (Mounted & Served by FastAPI)
    └── src/
        ├── App.jsx             # Router & ThemeProvider Application Wrapper
        ├── context/            # AuthContext (JWT Storage) & ThemeContext (Light/Dark Toggle)
        ├── services/           # Axios API Client (Relative /api Base URL)
        ├── components/         # Navbar, MovieCard, SeatSelectionModal, AuthModal, etc.
        └── pages/              # HomePage, MyBookingsPage, AdminDashboardPage
```

---

## ⚡ Quick Start (Single Command Launch)

Run from the project root directory:

```bash
# 1. Seed Database (Optional / First Time)
npm run seed

# 2. Start Full-Stack Application (Frontend + Backend concurrently)
npm run dev
```

---

## 🌐 Application URLs

- **Full-Stack Application**: [http://localhost:8000](http://localhost:8000)
- **API Swagger Documentation**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🔐 Credentials for Testing

- **Sample User 1**: `rahul@example.com` / `password123`
- **Sample User 2**: `priya@example.com` / `password123`

---

## 🗣️ How to Explain This Project to Anyone (1-Minute Overview)

> **"This is a full-stack Movie Ticket Booking Application. It has a React frontend for the user interface, a Python FastAPI backend for processing data, and a MongoDB database for storing movies, users, and ticket bookings."**

---

### 📦 The 3 Core Pillars Explained Simply:

1. **Backend (`backend/`) — The Brain**:
   - Built with **FastAPI** (Python).
   - Handles login authentication, seat availability, ticket confirmation, and revenue calculations.
   - Files to mention:
     - `main.py`: The main server entry point that connects the backend API with the frontend interface.
     - `database.py`: Handles connection to the MongoDB database.
     - `seed_db.py`: Pre-loads initial data (sample movies, theatres, and user tickets).

2. **Frontend (`frontend/`) — The Face**:
   - Built with **React** & **Tailwind CSS**.
   - Features **Light & Dark mode**, interactive seat selection, instant price calculation, and responsive design.
   - Files to mention:
     - `App.jsx`: Sets up application routes and theme context.
     - `components/`: UI components like `Navbar.jsx`, `MovieCard.jsx`, and `SeatSelectionModal.jsx`.
     - `pages/`: Main screens (`HomePage.jsx`, `MyBookingsPage.jsx`, `AdminDashboardPage.jsx`).

3. **MongoDB Database — The Storage**:
   - Stores 4 clear collections: `movies`, `theatres`, `users`, and `bookings`.
   - Runs MongoDB aggregation pipelines for admin analytics (Revenue, Top-selling movie, Total tickets sold).

