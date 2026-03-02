from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
import models, schemas
from database import get_db

router = APIRouter(
    prefix="/api/auth",
    tags=["Auth"]
)

@router.post("/signup", response_model=schemas.AuthResponse)
def signup(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already exists")
    
    new_user = models.User(username=user.username, password=user.password, name=user.name)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return schemas.AuthResponse(success=True, user=new_user)

@router.post("/login", response_model=schemas.AuthResponse)
def login(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username, models.User.password == user.password).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    return schemas.AuthResponse(success=True, user=db_user)

@router.get("/me", response_model=dict)
def get_me():
    # Placeholder since we are not fully implementing session/JWT here yet to match frontend strictly without refactoring all frontend code. 
    # Usually we get from token/session. The frontend fetch("/api/auth/me") assumes a session cookie.
    # To make the migration easy, we could implement JWT, but frontend doesn't send token.
    # In this MVP backend migration, we might need a workaround for sessions or update frontend to send user_id.
    # Actually, we should probably add a mock or return not authenticated for now if no token.
    raise HTTPException(status_code=401, detail="Not authenticated")

@router.post("/logout")
def logout():
    return {"success": True}
