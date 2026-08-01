from pydantic import BaseModel
from typing import List

class ScreenSchema(BaseModel):
    screen_number: int
    seats: int

class TheatreCreate(BaseModel):
    name: str
    location: str
    total_seats: int
    screens: List[ScreenSchema]

class TheatreResponse(BaseModel):
    id: str
    name: str
    location: str
    total_seats: int
    screens: List[ScreenSchema]
