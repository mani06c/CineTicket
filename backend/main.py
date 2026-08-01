import os
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from database import get_database, close_database
from routes import auth, movies, theatres, bookings, stats

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("movie_booking_app")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIST = os.path.abspath(os.path.join(BASE_DIR, "..", "frontend", "dist"))

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing Movie Ticket Booking System backend...")
    db = get_database()
    try:
        movie_count = await db.movies.count_documents({})
        logger.info(f"Connected to MongoDB '{db.name}'. Existing movies: {movie_count}")
    except Exception as e:
        logger.warning(f"Could not reach MongoDB at startup: {e}. Please make sure MongoDB service is running.")
    yield
    await close_database()
    logger.info("Database connection closed.")

app = FastAPI(
    title="Movie Ticket Booking API",
    description="FastAPI + MongoDB async backend for Movie Ticket Booking System",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Middleware setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(auth.router)
app.include_router(movies.router)
app.include_router(theatres.router)
app.include_router(bookings.router)
app.include_router(stats.router)

# Mount static assets if build exists
assets_dir = os.path.join(FRONTEND_DIST, "assets")
if os.path.exists(assets_dir):
    app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

@app.get("/{full_path:path}")
async def serve_spa(full_path: str):
    # API 404 fallback
    if full_path.startswith("api/"):
        return JSONResponse({"detail": "Not Found"}, status_code=404)
        
    # Check if exact static file requested exists (e.g. favicon.ico, images)
    file_path = os.path.join(FRONTEND_DIST, full_path)
    if full_path and os.path.exists(file_path) and os.path.isfile(file_path):
        return FileResponse(file_path)
        
    # Serve SPA index.html for frontend routes
    index_file = os.path.join(FRONTEND_DIST, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
        
    return JSONResponse({
        "message": "🎬 Welcome to Movie Ticket Booking System API",
        "docs_url": "/docs",
        "status": "online"
    })

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

