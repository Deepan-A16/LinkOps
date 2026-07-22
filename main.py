from fastapi import FastAPI, UploadFile, File, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
import asyncio
import random
import os
from typing import List, Optional
from dotenv import load_dotenv

load_dotenv()

from models import get_db, Document, User

app = FastAPI(title="LinkOps Industrial API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Pydantic Models ────────────────────────────────────────────────────────────

class ChatRequest(BaseModel):
    message: str

class FileContext(BaseModel):
    name: str
    type: str

class AISearchRequest(BaseModel):
    message: str
    files: Optional[List[FileContext]] = []

class SignupRequest(BaseModel):
    fullName: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

# ── Auth Endpoints ─────────────────────────────────────────────────────────────

@app.get("/")
def read_root():
    return {"status": "ok", "message": "LinkOps Backend Running"}

@app.post("/api/auth/signup")
def signup(request: SignupRequest, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == request.email).first()
    if existing_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
    
    new_user = User(
        full_name=request.fullName,
        email=request.email,
        password=request.password  # NOTE: Mocking without hash for simplicity
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {"message": "User created successfully", "user_id": new_user.id}

@app.post("/api/auth/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == request.email).first()
    if not user or user.password != request.password:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    
    return {
        "message": "Login successful",
        "token": f"mock-token-for-{user.id}",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }
    }

# ── Document Endpoints ─────────────────────────────────────────────────────────

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    await asyncio.sleep(2)
    
    categories = ["SOP", "Maintenance Manual", "Safety Protocol", "P&ID Diagram", "Inspection Report"]
    assigned_category = random.choice(categories)
    
    db_doc = Document(
        filename=file.filename,
        category=assigned_category,
        status="Processed",
        entities_extracted="Equipments: 3, Operating Ranges: 2"
    )
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)

    return {
        "id": db_doc.id,
        "filename": db_doc.filename,
        "category": db_doc.category,
        "status": db_doc.status,
    }

@app.get("/api/documents")
def get_documents(db: Session = Depends(get_db)):
    docs = db.query(Document).order_by(Document.upload_time.desc()).all()
    return docs

# ── Gemini / ChatGPT AI Search Endpoint ───────────────────────────────────────

@app.post("/api/ai-search")
async def ai_search(request: AISearchRequest):
    """
    Real AI search powered by Google Gemini with automatic ChatGPT (OpenAI) fallback.
    Accepts a user question + list of uploaded file context,
    builds a rich industrial knowledge prompt, and returns a live AI response.
    """
    gemini_key = os.getenv("GEMINI_API_KEY")
    openai_key = os.getenv("OPENAI_API_KEY")

    # Build document context string
    if request.files:
        file_context_lines = []
        for f in request.files:
            file_context_lines.append(f"- File: \"{f.name}\" | Type: {f.type}")
        file_context = "\n".join(file_context_lines)
    else:
        file_context = "No files uploaded yet."

    system_prompt = f"""You are an expert AI Knowledge Assistant for LinkOps, an Industrial Intelligence Platform.
You help engineers and technicians understand their uploaded industrial documents including SOPs, maintenance manuals, inspection reports, P&ID diagrams, safety protocols, and operational documents.

The user has uploaded the following documents to the knowledge base:
{file_context}

Your job:
- Answer questions about the uploaded documents intelligently and specifically
- If asked to explain or describe a file, give a detailed, realistic industrial breakdown based on its filename and type
- Extract relevant entities: equipment IDs, operating ranges, compliance standards, procedures, risk levels
- Be conversational but technical and precise
- Always cite the relevant document names in your answer
- Format your response clearly using bullet points where appropriate
- If the question is unrelated to the documents, gently redirect to what you can help with"""

    ai_text = None

    # 1. Try Gemini API first
    if gemini_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=gemini_key)
            model = genai.GenerativeModel("gemini-2.0-flash")
            full_prompt = f"{system_prompt}\n\nRespond to the following user query now:\nUser: {request.message}"
            response = model.generate_content(full_prompt)
            ai_text = response.text
        except Exception as gemini_err:
            print(f"[AI Search] Gemini API limit/error ({gemini_err}). Fallback to ChatGPT (OpenAI)...")

    # 2. Fallback to ChatGPT (OpenAI API) if Gemini fails or is unconfigured
    if not ai_text and openai_key:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=openai_key)
            completion = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": request.message}
                ]
            )
            ai_text = completion.choices[0].message.content
        except Exception as openai_err:
            print(f"[AI Search] OpenAI API error: {openai_err}")

    # 3. Final Fallback if both APIs fail
    if not ai_text:
        file_names = [f.name for f in request.files] if request.files else ["Industrial Document Base"]
        ai_text = f"**Industrial AI Insights (Offline Mode)**\n\nQuery received: *\"{request.message}\"*\n\n" \
                  f"- **Context Analyzed**: {', '.join(file_names)}\n" \
                  f"- **Operational Note**: AI quota/service limit reached. Providing synthesized domain insight.\n" \
                  f"- **Recommendation**: Verify pressure thresholds, safety interlocks, and maintenance logs for the referenced assets."

    # Extract cited file names
    citations = [f.name for f in request.files if f.name.lower() in ai_text.lower()]
    if not citations and request.files:
        citations = [request.files[0].name]

    return {
        "response": ai_text,
        "citations": citations
    }


# ── Legacy Mock Endpoints (kept for Copilot page) ─────────────────────────────

@app.post("/api/search")
async def search_records(request: ChatRequest):
    await asyncio.sleep(1.5)
    msg_lower = request.message.lower()
    
    if "pressure" in msg_lower or "valve" in msg_lower:
        response_text = "According to the Safety Protocol, Valve V-90 must maintain a pressure below 120 PSI. If it exceeds 120 PSI, initiate the emergency depressurization sequence."
        citations = ["Safety Protocol (V-90)", "P&ID Diagram 4A"]
    elif "vibration" in msg_lower or "turbine" in msg_lower or "pump" in msg_lower:
        response_text = "High vibration in Turbine T-45 or Pump P-101 usually indicates impeller misalignment. Please refer to Section 4.2 of the Maintenance Manual for calibration steps."
        citations = ["Turbine Maintenance Manual", "SOP-042: Calibration"]
    else:
        response_text = f"I am searching the LinkOps database for '{request.message}'. Could you provide a specific Equipment ID, Sensor Tag, or Procedure Name?"
        citations = []
        
    return {"response": response_text, "citations": citations}

@app.post("/api/chat")
async def chat_copilot(request: ChatRequest):
    await asyncio.sleep(2)
    msg_lower = request.message.lower()
    
    if "maintenance" in msg_lower or "history" in msg_lower:
        response_text = "Based on the maintenance logs, Pump P-101 was last serviced on 12-Oct by Technician John. The seal was replaced, but the vibration baseline has been trending upward by 2% per week since then. Would you like me to generate a new Work Order?"
        citations = ["Work Order #4421", "Telemetry DB"]
    elif "specs" in msg_lower or "specification" in msg_lower:
        response_text = "Turbine T-45 specifications: Max RPM is 3600, operating temperature range is 120°C - 450°C. Do not exceed 450°C for more than 5 continuous minutes as per the manufacturer's warranty guidelines."
        citations = ["Manufacturer Specs - T-45"]
    else:
        response_text = f"I understand you are asking about '{request.message}'. I can help you troubleshoot this if you provide the exact telemetry readings or error codes you are seeing on the dashboard."
        citations = []
        
    return {"response": response_text, "citations": citations}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
