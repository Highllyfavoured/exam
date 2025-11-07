from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from dotenv import load_dotenv
import os
from database import db
from sqlalchemy import text
import bcrypt
import uvicorn
from state_data import populate_state

load_dotenv()

app = FastAPI(title="Nigerian States App", version="1.0.0")

# ENABLE CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str

#SIGNUP ROUTE 
@app.post("/signup")
def signup(data: SignupRequest):
    try:
        # Check if email already exists
        duplicate_query = text("""
            SELECT id FROM users WHERE email = :email
        """)
        existing = db.execute(duplicate_query, {"email": data.email}).fetchone()

        if existing:
            raise HTTPException(status_code=400, detail="Email already exists")

        # Hash password
        salt = bcrypt.gensalt()
        hashed_password = bcrypt.hashpw(data.password.encode("utf-8"), salt).decode("utf-8")

        # Insert new user (
        insert_query = text("""
            INSERT INTO users (name, email, password)
            VALUES (:name, :email, :password)
        """)
        result = db.execute(insert_query, {
            "name": data.name,
            "email": data.email,
            "password": hashed_password
        })
        db.commit()

        # Get last inserted ID
        user_id = result.lastrowid

        return {
            "message": "User signed up successfully!",
            "data": {
                "user_id": user_id
            }
        }

    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# LOGIN ROUTE
@app.post("/login")
def login(data: LoginRequest):
    try:
        # Find user by email
        query = text("""
            SELECT * FROM users WHERE email = :email
        """)
        result = db.execute(query, {"email": data.email}).mappings().fetchone()

        if not result:
            raise HTTPException(status_code=404, detail="User does not exist")

        # Verify password
        is_valid = bcrypt.checkpw(data.password.encode("utf-8"), result["password"].encode("utf-8"))
        if not is_valid:
            raise HTTPException(status_code=400, detail="Invalid email or password")

        return {
            "message": "User logged in successfully",
            "userData": {
                "id": result["id"],
                "name": result["name"],
                "email": result["email"]
            }
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get('/states')
def get_states():
    try:
        query = text('SELECT * FROM states')
        result = db.execute(query).fetchall()
        states = []
        
        for row in result:
            states.append({
                'id': row.id,
                'name': row.name,
                'capital': row.capital,
                'region': row.region,
                'slogan':row.slogan, 
                'population': row.population,
                'landmark': row.landmarks
                
            })
        return {'states': states}   
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
# RUN SERVER 
if __name__ == "__main__":
    uvicorn.run(
        app,
        host=os.getenv("HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", 8000))
    )
