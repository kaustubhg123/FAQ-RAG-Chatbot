from fastapi import APIRouter
from database import cursor
from auth import verify_password, create_token

router = APIRouter()

@router.post("/login")
def login(data: dict):

    username = data["username"]
    password = data["password"]

    cursor.execute(
        "SELECT password, role FROM users WHERE username=?",
        (username,)
    )

    result = cursor.fetchone()

    if not result:
        return {"error": "user not found"}

    if verify_password(password, result[0]):

        token = create_token({
            "user": username,
            "role": result[1]
        })

        return {
            "token": token,
            "role": result[1]
        }

    return {"error": "invalid password"}