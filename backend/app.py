from fastapi import FastAPI
from routes import login, chat, admin, feedback

app = FastAPI()

app.include_router(login.router)
app.include_router(chat.router)
app.include_router(admin.router)
app.include_router(feedback.router)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)