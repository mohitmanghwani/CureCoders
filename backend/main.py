from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models

# Create tables
models.Base.metadata.create_all(bind=engine)

from routers import auth, analysis, chat, hospitals

app = FastAPI(title="CureCoders API")

# Setup CORS to allow the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"], # Adjust as needed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(analysis.router)
app.include_router(chat.router)
app.include_router(hospitals.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to CureCoders API"}
