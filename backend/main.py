from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.api import routes
from app.core.middleware import clerk_auth_middleware
from pipeline import generate_questions_for_topic, auto_tag_each_generated_question, db_papers, embeddings
import uvicorn

app = FastAPI()

# ✅ Allow frontend calls
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Clerk auth middleware
app.middleware("http")(clerk_auth_middleware)


class QuestionRequest(BaseModel):
    topics: list[str]
    num_questions: int


@app.post("/generate-paper")
async def generate_paper(req: QuestionRequest, request: Request):
    if not request.state.user:
        raise HTTPException(status_code=401, detail="Unauthorized")

    final_paper = []
    for topic in req.topics:
        generated_questions = generate_questions_for_topic(topic, num_questions=req.num_questions)
        tagged_questions = auto_tag_each_generated_question(generated_questions, db_papers, embeddings)
        final_paper.append(f"--- {topic} ---\n\n{tagged_questions}")

    combined_paper = "\n\n".join(final_paper)

    return {
        "topics": req.topics,
        "num_questions": req.num_questions,
        "questions": combined_paper
    }


@app.get("/secure-endpoint")
async def secure_endpoint(request: Request):
    if not request.state.user:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return {"message": "Hello!", "user": request.state.user}


# ✅ Include additional routes
app.include_router(routes.router)

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
