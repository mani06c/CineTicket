from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query, status
from bson import ObjectId
from database import get_database, parse_json
from models.movie import MovieCreate, MovieResponse

router = APIRouter(prefix="/api/movies", tags=["Movies"])

@router.get("", response_model=List[MovieResponse])
async def list_movies(
    language: Optional[str] = Query(None, description="Filter movies by language"),
    search: Optional[str] = Query(None, description="Search movies by title or genre")
):
    db = get_database()
    query = {}
    
    if language and language.lower() != "all":
        query["language"] = {"$regex": f"^{language}$", "$options": "i"}
        
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"genre": {"$regex": search, "$options": "i"}}
        ]
        
    cursor = db.movies.find(query)
    movies = await cursor.to_list(length=100)
    return parse_json(movies)

@router.get("/{movie_id}", response_model=MovieResponse)
async def get_movie(movie_id: str):
    db = get_database()
    try:
        obj_id = ObjectId(movie_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid movie ID format")
        
    movie = await db.movies.find_one({"_id": obj_id})
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
        
    return parse_json(movie)

@router.post("", response_model=MovieResponse, status_code=status.HTTP_201_CREATED)
async def create_movie(movie_data: MovieCreate):
    db = get_database()
    movie_doc = movie_data.model_dump()
    result = await db.movies.insert_one(movie_doc)
    movie_doc["_id"] = result.inserted_id
    return parse_json(movie_doc)
