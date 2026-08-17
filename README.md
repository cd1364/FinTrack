# FinTrack

This project is being built step by step for learning purposes.

## Phase 1: FastAPI backend with in-memory expense data

We are starting with a minimal backend that:
- exposes a health endpoint
- stores expenses in memory for testing
- follows REST conventions for CRUD operations
- prepares the structure for future SQLAlchemy and PostgreSQL integration

### Current folder structure

```text
FinTrack/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── database/
│   │   │   ├── __init__.py
│   │   │   └── database.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── expense.py
│   │   ├── routers/
│   │   │   ├── __init__.py
│   │   │   └── expenses.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   └── expense.py
│   │   └── services/
│   ├── requirements.txt
│   └── .venv/   # created locally when you install dependencies
├── frontend/
│   └── (to be created later)
├── .gitignore
└── README.md
```

### Why this phase matters

This phase helps us understand the basic architecture:
- React will call the backend with HTTP requests later
- FastAPI will validate request data with Pydantic schemas
- the app will run without a database at first
- the model and database config are already prepared for PostgreSQL later

### Run the backend

From the backend folder:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

Then open:

- http://127.0.0.1:8001/health
- http://127.0.0.1:8001/docs

### Existing backend endpoints

- GET /health
- GET /expenses
- GET /expenses/{id}
- POST /expenses
- PUT /expenses/{id}
- DELETE /expenses/{id}

### Important note about PostgreSQL

PostgreSQL is intentionally not required in this phase.
The project is structured to support it later by adding:
- SQLAlchemy model definitions
- a database configuration file
- a PostgreSQL connection URL
- a database session setup

That change can happen later without rewriting the API structure.
