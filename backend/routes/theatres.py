from typing import List
from fastapi import APIRouter, HTTPException, status
from bson import ObjectId
from database import get_database, parse_json
from models.theatre import TheatreCreate, TheatreResponse

router = APIRouter(prefix="/api/theatres", tags=["Theatres"])

@router.get("", response_model=List[TheatreResponse])
async def list_theatres():
    db = get_database()
    cursor = db.theatres.find({})
    theatres = await cursor.to_list(length=100)
    return parse_json(theatres)

@router.post("", response_model=TheatreResponse, status_code=status.HTTP_201_CREATED)
async def create_theatre(theatre_data: TheatreCreate):
    db = get_database()
    theatre_doc = theatre_data.model_dump()
    result = await db.theatres.insert_one(theatre_doc)
    theatre_doc["_id"] = result.inserted_id
    return parse_json(theatre_doc)
