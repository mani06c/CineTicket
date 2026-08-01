from pydantic import BaseModel
from typing import List, Optional

class BookingCreate(BaseModel):
    movie_id: str
    theatre_id: str
    seats_booked: int
    seat_numbers: List[str]
    show_time: str
    amount_paid: float

class BookingResponse(BaseModel):
    id: str
    movie_id: str
    theatre_id: str
    user_id: Optional[str] = None
    user_name: str
    seats_booked: int
    seat_numbers: List[str]
    show_time: str
    amount_paid: float
    booking_date: str
    status: str = "confirmed"
    movie: Optional[dict] = None
    theatre: Optional[dict] = None
