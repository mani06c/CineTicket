from fastapi import APIRouter
from database import get_database, parse_json

router = APIRouter(prefix="/api/stats", tags=["Stats"])

@router.get("/total-tickets")
async def get_total_tickets():
    db = get_database()
    pipeline = [
        {"$match": {"status": "confirmed"}},
        {"$group": {"_id": None, "total_tickets": {"$sum": "$seats_booked"}}}
    ]
    cursor = db.bookings.aggregate(pipeline)
    result = await cursor.to_list(length=1)
    total = result[0]["total_tickets"] if result else 0
    return {"total_tickets": total}

@router.get("/revenue-by-movie")
async def get_revenue_by_movie():
    db = get_database()
    pipeline = [
        {"$match": {"status": "confirmed"}},
        {"$group": {"_id": "$movie_id", "revenue": {"$sum": "$amount_paid"}, "tickets_sold": {"$sum": "$seats_booked"}}},
        {
            "$lookup": {
                "from": "movies",
                "localField": "_id",
                "foreignField": "_id",
                "as": "movie"
            }
        },
        {"$unwind": "$movie"},
        {
            "$project": {
                "_id": 0,
                "movie_id": {"$toString": "$_id"},
                "title": "$movie.title",
                "language": "$movie.language",
                "revenue": 1,
                "tickets_sold": 1
            }
        },
        {"$sort": {"revenue": -1}}
    ]
    cursor = db.bookings.aggregate(pipeline)
    results = await cursor.to_list(length=50)
    return parse_json(results)

@router.get("/top-selling")
async def get_top_selling_movie():
    db = get_database()
    pipeline = [
        {"$match": {"status": "confirmed"}},
        {"$group": {"_id": "$movie_id", "tickets_sold": {"$sum": "$seats_booked"}, "revenue": {"$sum": "$amount_paid"}}},
        {"$sort": {"tickets_sold": -1}},
        {"$limit": 1},
        {
            "$lookup": {
                "from": "movies",
                "localField": "_id",
                "foreignField": "_id",
                "as": "movie"
            }
        },
        {"$unwind": "$movie"},
        {
            "$project": {
                "_id": 0,
                "movie_id": {"$toString": "$_id"},
                "title": "$movie.title",
                "poster_url": "$movie.poster_url",
                "language": "$movie.language",
                "rating": "$movie.rating",
                "tickets_sold": 1,
                "revenue": 1
            }
        }
    ]
    cursor = db.bookings.aggregate(pipeline)
    results = await cursor.to_list(length=1)
    return parse_json(results[0]) if results else {}

@router.get("/admin-summary")
async def get_admin_summary():
    db = get_database()
    
    # 1. Total Tickets & Revenue
    rev_pipeline = [
        {"$match": {"status": "confirmed"}},
        {"$group": {"_id": None, "total_tickets": {"$sum": "$seats_booked"}, "total_revenue": {"$sum": "$amount_paid"}}}
    ]
    rev_res = await db.bookings.aggregate(rev_pipeline).to_list(1)
    total_tickets = rev_res[0]["total_tickets"] if rev_res else 0
    total_revenue = rev_res[0]["total_revenue"] if rev_res else 0.0

    # 2. Revenue By Movie
    revenue_by_movie = await get_revenue_by_movie()

    # 3. Top Selling
    top_selling = await get_top_selling_movie()

    # 4. All Bookings joined with movie and user info
    all_bookings_pipeline = [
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
    all_bookings = await db.bookings.aggregate(all_bookings_pipeline).to_list(100)

    # 5. Total Movies & Theatres count
    movie_count = await db.movies.count_documents({})
    theatre_count = await db.theatres.count_documents({})

    return parse_json({
        "total_tickets": total_tickets,
        "total_revenue": total_revenue,
        "movie_count": movie_count,
        "theatre_count": theatre_count,
        "top_selling": top_selling,
        "revenue_by_movie": revenue_by_movie,
        "all_bookings": all_bookings
    })
