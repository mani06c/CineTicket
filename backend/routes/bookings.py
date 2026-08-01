from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, HTTPException, Depends, status, Query
from bson import ObjectId
from database import get_database, parse_json
from models.booking import BookingCreate, BookingResponse
from auth.jwt_handler import get_current_user_payload

router = APIRouter(prefix="/api/bookings", tags=["Bookings"])

@router.get("", response_model=List[BookingResponse])
async def get_user_bookings(payload: dict = Depends(get_current_user_payload)):
    db = get_database()
    user_id = payload.get("sub")
    
    pipeline = [
        {"$match": {"$or": [{"user_id": user_id}, {"user_id": ObjectId(user_id) if ObjectId.is_valid(user_id) else None}]}},
        {"$sort": {"booking_date": -1}},
        {
            "$lookup": {
                "from": "movies",
                "localField": "movie_id",
                "foreignField": "_id",
                "as": "movie"
            }
        },
        {"$unwind": {"path": "$movie", "preserveNullAndEmptyArrays": True}},
        {
            "$lookup": {
                "from": "theatres",
                "localField": "theatre_id",
                "foreignField": "_id",
                "as": "theatre"
            }
        },
        {"$unwind": {"path": "$theatre", "preserveNullAndEmptyArrays": True}}
    ]
    
    cursor = db.bookings.aggregate(pipeline)
    bookings = await cursor.to_list(length=100)
    return parse_json(bookings)

@router.get("/occupied-seats")
async def get_occupied_seats(movie_id: str, theatre_id: str, show_time: str):
    db = get_database()
    try:
        m_id = ObjectId(movie_id) if ObjectId.is_valid(movie_id) else movie_id
        t_id = ObjectId(theatre_id) if ObjectId.is_valid(theatre_id) else theatre_id
    except Exception:
        m_id, t_id = movie_id, theatre_id

    query = {
        "$or": [
            {"movie_id": m_id},
            {"movie_id": str(movie_id)}
        ],
        "status": "confirmed"
    }
    if show_time:
        query["show_time"] = show_time

    cursor = db.bookings.find(query)
    bookings = await cursor.to_list(length=200)
    
    occupied = []
    for b in bookings:
        occupied.extend(b.get("seat_numbers", []))
        
    return {"occupied_seats": list(set(occupied))}

@router.post("", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
async def create_booking(
    booking_data: BookingCreate,
    payload: dict = Depends(get_current_user_payload)
):
    db = get_database()
    user_id = payload.get("sub")
    user_name = payload.get("name", "Customer")
    
    try:
        movie_obj_id = ObjectId(booking_data.movie_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid Movie ID format")
        
    try:
        theatre_obj_id = ObjectId(booking_data.theatre_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid Theatre ID format")

    movie = await db.movies.find_one({"_id": movie_obj_id})
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
        
    theatre = await db.theatres.find_one({"_id": theatre_obj_id})
    if not theatre:
        raise HTTPException(status_code=404, detail="Theatre not found")
        
    booking_doc = {
        "movie_id": movie_obj_id,
        "theatre_id": theatre_obj_id,
        "user_id": user_id,
        "user_name": user_name,
        "seats_booked": booking_data.seats_booked,
        "seat_numbers": booking_data.seat_numbers,
        "show_time": booking_data.show_time,
        "amount_paid": booking_data.amount_paid,
        "booking_date": datetime.utcnow().isoformat(),
        "status": "confirmed"
    }
    
    result = await db.bookings.insert_one(booking_doc)
    booking_doc["_id"] = result.inserted_id
    booking_doc["movie"] = movie
    booking_doc["theatre"] = theatre
    
    return parse_json(booking_doc)

@router.get("/{booking_id}", response_model=BookingResponse)
async def get_booking_detail(
    booking_id: str,
    payload: dict = Depends(get_current_user_payload)
):
    db = get_database()
    try:
        b_id = ObjectId(booking_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid booking ID format")
        
    pipeline = [
        {"$match": {"_id": b_id}},
        {
            "$lookup": {
                "from": "movies",
                "localField": "movie_id",
                "foreignField": "_id",
                "as": "movie"
            }
        },
        {"$unwind": {"path": "$movie", "preserveNullAndEmptyArrays": True}},
        {
            "$lookup": {
                "from": "theatres",
                "localField": "theatre_id",
                "foreignField": "_id",
                "as": "theatre"
            }
        },
        {"$unwind": {"path": "$theatre", "preserveNullAndEmptyArrays": True}}
    ]
    
    cursor = db.bookings.aggregate(pipeline)
    bookings = await cursor.to_list(length=1)
    if not bookings:
        raise HTTPException(status_code=404, detail="Booking not found")
        
    return parse_json(bookings[0])
