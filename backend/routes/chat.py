from fastapi import APIRouter
from rag_pipeline import query_rag

router = APIRouter()

@router.post("/chat")
def chat(data: dict):

    question = data["question"]

    result = query_rag(question)

    return result