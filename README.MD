# CureCoders

CureCoders is an AI-powered healthcare application that allows patients to input their symptoms and receive a detailed Risk Analysis Report, engage with an AI Health Assistant, and discover nearby specialized medical facilities.

The application leverages a modern tech stack:
- **Frontend**: React (Vite) + TailwindCSS
- **Backend**: Python FastAPI
- **AI Processing**: Ollama local models (`gemma3:1b`) powered by LangChain
- **Location Services**: Google Maps API

---

## Features
1. **Symptom Checker**: A comprehensive form capturing patient details, medical history, medications, and dynamic symptom tracking.
2. **Risk Analysis Report**: An AI-generated report leveraging `gemma3:1b` to provide potential condition risks, tailored diet and sleep recommendations, precautions, and transmission details.
3. **AI Chat Consultation**: An interactive chatbot providing context-aware medical guidance (Note: Not a substitute for professional medical advice).
4. **Nearby Hospitals**: Automatically locates specialized hospitals nearby based on the AI's risk assessment category.

---

## Project Structure

```text
CureCoders/
├── backend/            # FastAPI Application
│   ├── main.py         # App entry point
│   ├── database.py     # SQLite configuration
│   ├── models.py       # SQLAlchemy database models
│   ├── schemas.py      # Pydantic validation schemas
│   ├── routers/        # API route handlers (auth, analysis, chat, hospitals)
│   └── .env            # Environment variables (Keys)
├── frontend/           # React + Vite Application
│   ├── src/
│   │   ├── components/ # React components (Dashboard, Form, Risk Analysis, etc.)
│   │   ├── services/   # API communication wrappers
│   │   └── ...
│   ├── package.json
│   └── vite.config.ts  # Configured to proxy /api to the FastAPI backend
├── requirement.txt     # Python dependencies
└── README.MD           # This file
```

---

## Prerequisites

Before starting, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (for frontend dependencies)
- [Python 3.10+](https://www.python.org/) or [Anaconda/Miniconda](https://docs.anaconda.com/free/miniconda/)
- [Ollama](https://ollama.com/) (Required for local AI processing)

---

## Backend Setup (FastAPI)

1. **Create and activate a Python environment** (using Conda):
   ```bash
   conda create -n curecoder python=3.10
   conda activate curecoder
   ```

2. **Install Python dependencies**:
   ```bash
   pip install -r requirement.txt
   ```

3. **Configure the Local AI Model (Ollama)**:
   Ensure Ollama is running and pull the required model:
   ```bash
   ollama pull gemma3:1b
   ollama run gemma3:1b
   ```
   *(You can exit the run prompt once it succeeds by typing `/bye`)*

4. **Set Environment Variables**:
   In the `backend` folder, ensure the `.env` file contains your credentials:
   ```env
   GOOGLE_API_KEY="AIzaSyYourGoogleMapsApiKeyHere"
   JWT_SECRET="your-secure-secret"
   ```

5. **Start the FastAPI Server**:
   Run the backend from the `backend/` directory:
   ```bash
   cd backend
   uvicorn main:app --reload
   ```
   The backend will be available at `http://127.0.0.1:8000`
   *You can view the interactive API documentation at `http://127.0.0.1:8000/docs`*

---

## Frontend Setup (React/Vite)

1. **Install Node dependencies**:
   Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   npm install
   ```

2. **Start the Development Server**:
   ```bash
   npm run dev
   ```

3. **Access the Application**:
   Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).
   *(Note: The frontend is configured to automatically proxy API requests from `/api/*` to the FastAPI backend at port 8000).*

---

## Usage Guide
1. Create an account via the Sign Up form.
2. Fill out the **Check Symptoms** form precisely. The more details you provide (including medical history and medications), the better the AI analysis.
3. Review the **Risk Analysis** tab to see your generated report.
4. If you have questions, move to the **AI Consultation** tab to chat with the model.
5. If medical care is recommended, use the **Nearby Hospitals** tab to find the closest facilities via Google Maps.