from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Request Model
class SkillInput(BaseModel):
    skills: str


# Enable CORS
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
def analyze(data: SkillInput):

    skill_list = [
        skill.strip().lower()
        for skill in data.skills.split(",")
        if skill.strip() != ""
    ]


    technical = 40
    creative = 40
    analytical = 40
    interpersonal = 40

    if "python" in skill_list or "ai" in skill_list:
        technical += 40
        analytical += 25

    if "design" in skill_list:
        creative += 30

    if "leadership" in skill_list or "communication" in skill_list:
        interpersonal += 30

    # Prevent values from exceeding 100
    technical = min(technical, 100)
    creative = min(creative, 100)
    analytical = min(analytical, 100)
    interpersonal = min(interpersonal, 100)

    return {
        "technical": technical,
        "creative": creative,
        "analytical": analytical,
        "interpersonal": interpersonal
    }