from pydantic import BaseModel
from typing import List, Optional

# --- Auth Schemas ---
class UserCreate(BaseModel):
    username: str
    password: str
    name: str

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    name: str
    email: Optional[str] = None

    class Config:
        from_attributes = True

class AuthResponse(BaseModel):
    success: bool
    user: UserResponse

# --- Data Schemas ---
class SymptomDuration(BaseModel):
    symptom: str
    duration: str

class SymptomInput(BaseModel):
    name: str
    age: int
    gender: str
    symptoms: List[SymptomDuration]
    medical_history: List[str]
    location: str
    height_cm: int
    weight_kg: int
    input_image: Optional[str] = None
    input_medical_report: Optional[str] = None
    current_medication_prescription: List[str]

class SymptomInputWrapper(BaseModel):
    input: SymptomInput

class RiskAssessment(BaseModel):
    potential_condition: str
    risk_percentage: str
    risk_level: str

class WeeklyRoutine(BaseModel):
    diet_recommendations: List[str]
    sleep_recommendation: str
    exercise: str

class TransmissionDetails(BaseModel):
    is_transmitted: bool
    transmission_mediums: List[str]

class RiskOutput(BaseModel):
    name: str
    age: int
    gender: str
    symptoms_summary: str
    risk_assessment: RiskAssessment
    weekly_routine_to_follow: WeeklyRoutine
    precautions_and_avoid: List[str]
    suggested_tests: List[str]
    myths_and_misconceptions: List[str]
    transmission_details: TransmissionDetails

class RiskOutputWrapper(BaseModel):
    output: RiskOutput

# --- Chat Schemas ---
class ChatMessage(BaseModel):
    role: str
    parts: List[dict]

class ChatRequest(BaseModel):
    history: List[ChatMessage]
    message: str
