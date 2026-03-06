from fastapi import APIRouter
from database import cursor, conn

router = APIRouter()

@router.post("/feedback")
def feedback(data: dict):

    cursor.execute(
        "INSERT INTO feedback(question,answer,rating) VALUES (?,?,?)",
        (data["question"], data["answer"], data["rating"])
    )

    conn.commit()

    return {"status": "saved"}