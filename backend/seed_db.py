import asyncio
import os
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorClient
import bcrypt
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "movie_booking")

MOVIES_SEED = [
    {
        "title": "Interstellar",
        "language": "English",
        "genre": ["Sci-Fi", "Drama", "Adventure"],
        "duration_minutes": 169,
        "release_date": "2014-11-07",
        "rating": 8.7,
        "poster_url": "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
        "price": 250
    },
    {
        "title": "Kantara: A Legend",
        "language": "Kannada",
        "genre": ["Action", "Thriller", "Drama"],
        "duration_minutes": 148,
        "release_date": "2022-09-30",
        "rating": 8.3,
        "poster_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
        "price": 220
    },
    {
        "title": "Jawan",
        "language": "Hindi",
        "genre": ["Action", "Thriller"],
        "duration_minutes": 169,
        "release_date": "2023-09-07",
        "rating": 7.5,
        "poster_url": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80",
        "price": 200
    },
    {
        "title": "Oppenheimer",
        "language": "English",
        "genre": ["Biography", "Drama", "History"],
        "duration_minutes": 180,
        "release_date": "2023-07-21",
        "rating": 8.9,
        "poster_url": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&auto=format&fit=crop&q=80",
        "price": 280
    },
    {
        "title": "KGF: Chapter 2",
        "language": "Kannada",
        "genre": ["Action", "Crime", "Drama"],
        "duration_minutes": 168,
        "release_date": "2022-04-14",
        "rating": 8.4,
        "poster_url": "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80",
        "price": 240
    },
    {
        "title": "Stree 2",
        "language": "Hindi",
        "genre": ["Comedy", "Horror"],
        "duration_minutes": 149,
        "release_date": "2024-08-15",
        "rating": 7.8,
        "poster_url": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
        "price": 210
    },
    {
        "title": "Dune: Part Two",
        "language": "English",
        "genre": ["Action", "Adventure", "Sci-Fi"],
        "duration_minutes": 166,
        "release_date": "2024-03-01",
        "rating": 8.6,
        "poster_url": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
        "price": 260
    },
    {
        "title": "777 Charlie",
        "language": "Kannada",
        "genre": ["Adventure", "Comedy", "Drama"],
        "duration_minutes": 164,
        "release_date": "2022-06-10",
        "rating": 8.8,
        "poster_url": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80",
        "price": 200
    }
]

THEATRES_SEED = [
    {
        "name": "PVR Cinemas - Orion Mall",
        "location": "Bengaluru",
        "total_seats": 120,
        "screens": [
            {"screen_number": 1, "seats": 60},
            {"screen_number": 2, "seats": 60}
        ]
    },
    {
        "name": "INOX - Forum Centre City",
        "location": "Mysuru",
        "total_seats": 100,
        "screens": [
            {"screen_number": 1, "seats": 50},
            {"screen_number": 2, "seats": 50}
        ]
    }
]

USERS_SEED = [
    {
        "name": "Rahul Sharma",
        "email": "rahul@example.com",
        "password": "password123"
    },
    {
        "name": "Priya Patel",
        "email": "priya@example.com",
        "password": "password123"
    }
]

async def seed_database():
    print(f"Connecting to MongoDB at {MONGO_URI}...")
    client = AsyncIOMotorClient(MONGO_URI)
    db = client[DB_NAME]

    # Clear collections
    await db.movies.delete_many({})
    await db.theatres.delete_many({})
    await db.users.delete_many({})
    await db.bookings.delete_many({})
    print("Cleared existing collections.")

    # 1. Insert Movies
    movie_results = await db.movies.insert_many(MOVIES_SEED)
    movie_ids = movie_results.inserted_ids
    print(f"Inserted {len(movie_ids)} movies.")

    # 2. Insert Theatres
    theatre_results = await db.theatres.insert_many(THEATRES_SEED)
    theatre_ids = theatre_results.inserted_ids
    print(f"Inserted {len(theatre_ids)} theatres.")

    # 3. Insert Users
    user_docs = []
    for u in USERS_SEED:
        user_docs.append({
            "name": u["name"],
            "email": u["email"].lower(),
            "password_hash": bcrypt.hashpw(u["password"].encode("utf-8"), bcrypt.gensalt()).decode("utf-8"),
            "created_at": datetime.utcnow().isoformat()
        })
    user_results = await db.users.insert_many(user_docs)
    user_ids = user_results.inserted_ids
    print(f"Inserted {len(user_ids)} users.")

    # 4. Insert Bookings
    sample_bookings = [
        # Interstellar
        {"m_idx": 0, "t_idx": 0, "u_idx": 0, "seats": 3, "seats_list": ["A1", "A2", "A3"], "time": "19:00", "days_ago": 1},
        {"m_idx": 0, "t_idx": 1, "u_idx": 1, "seats": 2, "seats_list": ["B4", "B5"], "time": "21:30", "days_ago": 2},
        {"m_idx": 0, "t_idx": 0, "u_idx": 0, "seats": 4, "seats_list": ["C1", "C2", "C3", "C4"], "time": "16:00", "days_ago": 3},
        # Kantara
        {"m_idx": 1, "t_idx": 1, "u_idx": 1, "seats": 2, "seats_list": ["A5", "A6"], "time": "18:30", "days_ago": 1},
        {"m_idx": 1, "t_idx": 0, "u_idx": 0, "seats": 5, "seats_list": ["D1", "D2", "D3", "D4", "D5"], "time": "14:00", "days_ago": 4},
        # Jawan
        {"m_idx": 2, "t_idx": 0, "u_idx": 1, "seats": 3, "seats_list": ["E1", "E2", "E3"], "time": "20:00", "days_ago": 2},
        {"m_idx": 2, "t_idx": 1, "u_idx": 0, "seats": 2, "seats_list": ["F1", "F2"], "time": "17:00", "days_ago": 5},
        # Oppenheimer
        {"m_idx": 3, "t_idx": 0, "u_idx": 0, "seats": 2, "seats_list": ["B1", "B2"], "time": "19:30", "days_ago": 1},
        {"m_idx": 3, "t_idx": 1, "u_idx": 1, "seats": 4, "seats_list": ["C5", "C6", "C7", "C8"], "time": "21:00", "days_ago": 3},
        # KGF 2
        {"m_idx": 4, "t_idx": 1, "u_idx": 0, "seats": 3, "seats_list": ["A8", "A9", "A10"], "time": "15:00", "days_ago": 2},
        # Dune 2
        {"m_idx": 6, "t_idx": 0, "u_idx": 1, "seats": 2, "seats_list": ["D8", "D9"], "time": "18:00", "days_ago": 4},
        # 777 Charlie
        {"m_idx": 7, "t_idx": 1, "u_idx": 0, "seats": 3, "seats_list": ["E5", "E6", "E7"], "time": "12:30", "days_ago": 6}
    ]

    booking_docs = []
    for b in sample_bookings:
        movie = MOVIES_SEED[b["m_idx"]]
        user_doc = user_docs[b["u_idx"]]
        m_id = movie_ids[b["m_idx"]]
        t_id = theatre_ids[b["t_idx"]]
        u_id = user_ids[b["u_idx"]]
        
        b_date = (datetime.utcnow() - timedelta(days=b["days_ago"])).isoformat()
        show_time = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d") + "T" + b["time"] + ":00Z"
        amount = b["seats"] * movie["price"]

        booking_docs.append({
            "movie_id": m_id,
            "theatre_id": t_id,
            "user_id": str(u_id),
            "user_name": user_doc["name"],
            "seats_booked": b["seats"],
            "seat_numbers": b["seats_list"],
            "show_time": show_time,
            "amount_paid": amount,
            "booking_date": b_date,
            "status": "confirmed"
        })

    await db.bookings.insert_many(booking_docs)
    print(f"Inserted {len(booking_docs)} bookings.")

    # Create Indexes
    await db.movies.create_index([("language", 1)])
    await db.movies.create_index([("title", "text")], default_language="none", language_override="text_language")
    await db.bookings.create_index([("movie_id", 1)])
    await db.bookings.create_index([("theatre_id", 1)])
    await db.bookings.create_index([("booking_date", -1)])
    await db.users.create_index([("email", 1)], unique=True)
    print("Database indexes created successfully.")

    client.close()
    print("Database seeding completed!")

if __name__ == "__main__":
    asyncio.run(seed_database())
