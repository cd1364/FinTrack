from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import expenses

app = FastAPI(title="Expense Tracker API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expenses.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
