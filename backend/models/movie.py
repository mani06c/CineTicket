from pydantic import BaseModel, Field
from typing import List, Optional

class MovieCreate(BaseModel):
    title: str
    language: str
    genre: List[str]
    duration_minutes: int
    release_date: str
    rating: float
    poster_url: str
    price: float

class MovieResponse(BaseModel):
    id: str
    title: str
    language: str
    genre: List[str]
    duration_minutes: int
    release_date: str
    rating: float
    poster_url: str
    price: float
