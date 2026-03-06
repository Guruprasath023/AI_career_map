import database 
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI Skill DNA Backend Running"}

@app.post("/analyze")
def analyze(data: dict):

    skills = [skill.strip().lower() for skill in data["skills"].split(",") if skill.strip()]

    technical = 40
    creative = 40
    analytical = 40
    interpersonal = 40

    if "python" in skills or "ai" in skills:
        technical += 40
        analytical += 25

    if "design" in skills:
        creative += 30

    if "leadership" in skills or "communication" in skills:
        interpersonal += 30

    # Prevent values from exceeding 100
    technical = min(technical, 100)
    creative = min(creative, 100)
    analytical = min(analytical, 100)
    interpersonal = min(interpersonal, 100)
    careers = []

    if technical >= 60:
        careers.append({"title":"AI Engineer","match":technical})

    if creative >=60:
        careers.append({"title":"UI/UX Designer","match":creative})

    if analytical >= 60:
        careers.append({"title":"Data Scientist","match":analytical})

    if interpersonal >= 60:
        careers.append({"title":"Product Manager","match":interpersonal})

    return {
    "technical": technical,
    "creative": creative,
    "analytical": analytical,
    "interpersonal": interpersonal,
    "careers": careers
}

    