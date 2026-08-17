# FinTrack — Expense Tracker

A simple, beginner-friendly **Expense Tracker web application** built to understand how a React frontend communicates with a FastAPI backend.

The project currently uses **temporary in-memory data**. PostgreSQL and SQLAlchemy are prepared for a future phase, but PostgreSQL is **not required** to run the current version.

## 🚀 Tech Stack

### Frontend
- React
- Vite
- JavaScript
- HTML/CSS
- Fetch API

### Backend
- Python
- FastAPI
- Pydantic
- SQLAlchemy ORM preparation

### Future Database
- PostgreSQL

## 🏗️ Current Architecture

```text
┌──────────────────────┐
│    React Frontend    │
│      Vite + JS       │
│    localhost:5173    │
└──────────┬───────────┘
           │
           │ HTTP / REST API
           ▼
┌──────────────────────┐
│    FastAPI Backend   │
│       Python         │
│    localhost:8001    │
└──────────┬───────────┘
           │
           │ Future
           ▼
┌──────────────────────┐
│      SQLAlchemy      │
│          ↓           │
│      PostgreSQL      │
└──────────────────────┘
```

### Current data flow

```text
React → FastAPI → In-memory data
```

### Planned data flow

```text
React → FastAPI → SQLAlchemy → PostgreSQL
```

---

## ✨ Features

### Dashboard
- Total expenses
- Current month's expenses
- Number of expenses
- Recent expenses

### Expense Management
- Add an expense
- View expenses
- Edit an expense
- Delete an expense
- Delete confirmation

### Expense Fields

Each expense can contain:

- Title
- Amount
- Category
- Date
- Description
- ID
- Created timestamp

### Categories

The application currently supports simple categories such as:

- Food
- Travel
- Shopping
- Bills
- Entertainment
- Health
- Education
- Other

---

## 📁 Project Structure

```text
FinTrack/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   ├── ExpenseList.jsx
│   │   │   ├── ExpenseItem.jsx
│   │   │   └── SummaryCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Expenses.jsx
│   │   │
│   │   ├── services/
│   │   │   └── expenseService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   │   └── expenses.py
│   │   ├── schemas/
│   │   │   └── expense.py
│   │   ├── models/
│   │   │   └── expense.py
│   │   └── database/
│   │       └── database.py
│   │
│   ├── requirements.txt
│   └── ...
│
├── README.md
└── .gitignore
```

> The exact file names may evolve as the project moves toward the PostgreSQL phase.

---

# 🔌 Backend API

The FastAPI backend currently provides the following endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/expenses` | Get all expenses |
| GET | `/expenses/{id}` | Get one expense |
| POST | `/expenses` | Create an expense |
| PUT | `/expenses/{id}` | Update an expense |
| DELETE | `/expenses/{id}` | Delete an expense |

FastAPI interactive documentation is available at:

```text
http://127.0.0.1:8001/docs
```

---

# ⚙️ Setup and Installation

## Prerequisites

Install:

- Python 3.x
- Node.js and npm
- Git

PostgreSQL is **not required yet**.

---

# 🐍 Backend Setup

Open a terminal and go to the backend:

```bash
cd backend
```

Install Python dependencies:

```bash
python -m pip install -r requirements.txt
```

Start the FastAPI server:

```bash
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

Backend will run at:

```text
http://127.0.0.1:8001
```

Test the health endpoint:

```bash
http://127.0.0.1:8001/health
```

You can also open the API documentation:

```text
http://127.0.0.1:8001/docs
```

---

# ⚛️ Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

If needed, you can start it with:

```bash
npm run dev -- --host 0.0.0.0
```

---

# 🔗 Connecting React to FastAPI

The frontend API communication is centralized in:

```text
frontend/src/services/expenseService.js
```

The service handles operations such as:

```text
getExpenses()
createExpense()
updateExpense()
deleteExpense()
```

The current backend URL is:

```text
http://127.0.0.1:8001
```

This keeps API communication separate from the UI components.

---

# 🔄 How the Application Works

For example, when adding an expense:

```text
1. User fills the React form
          ↓
2. React calls createExpense()
          ↓
3. HTTP POST request is sent
          ↓
4. FastAPI receives the request
          ↓
5. Pydantic validates the data
          ↓
6. FastAPI stores the expense temporarily
          ↓
7. Response is returned to React
          ↓
8. React updates the expense list
```

This is the main concept this project is designed to teach.

---

# 🗄️ Database Planning

PostgreSQL is intentionally **not connected in the current phase**.

The project already includes preparation for SQLAlchemy ORM and a future database layer.

The planned model is:

```text
Expense
----------------
id
title
amount
category
date
description
created_at
```

The future architecture will be:

```text
React
  ↓
FastAPI
  ↓
Pydantic Schemas
  ↓
Service / Business Logic
  ↓
SQLAlchemy ORM
  ↓
PostgreSQL
```

## Why PostgreSQL is not enabled yet?

The current goal is to understand:

- React components
- React state
- API requests
- FastAPI routes
- Pydantic validation
- CRUD operations
- Frontend/backend communication

Adding PostgreSQL at this stage would introduce additional setup before the basic application flow is fully understood.

---

# 🧠 Learning Goals

This project is being developed incrementally to understand:

### Frontend
- React components
- Props
- State
- Forms
- Events
- API calls
- Component organization
- Basic CSS

### Backend
- FastAPI
- REST APIs
- Pydantic schemas
- CRUD operations
- CORS
- API documentation

### Database — Future
- SQLAlchemy ORM
- Database sessions
- PostgreSQL
- Alembic migrations
- Relationships

### DevOps — Future
- Docker
- Docker Compose
- Environment variables
- CI/CD
- AWS deployment

---

# 🧪 Current Verification

The current version has been tested with:

### Backend

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8001
```

Health check:

```text
GET http://127.0.0.1:8001/health
```

Expected result:

```json
{
  "status": "ok"
}
```

### Frontend

```bash
npm run build
```

The Vite production build completes successfully.

The development server is available at:

```text
http://localhost:5173/
```

---

# 🛣️ Roadmap

## Phase 1 — Backend Foundation ✅

- [x] FastAPI application
- [x] Health endpoint
- [x] CRUD API
- [x] Temporary in-memory storage
- [x] Pydantic schemas
- [x] SQLAlchemy model preparation
- [x] PostgreSQL configuration placeholder

## Phase 2 — React Frontend ✅

- [x] React + Vite setup
- [x] Dashboard
- [x] Expense form
- [x] Expense list
- [x] Edit expense
- [x] Delete expense
- [x] API service layer
- [x] React → FastAPI integration
- [x] Basic responsive UI

## Phase 3 — PostgreSQL + SQLAlchemy 🔜

- [ ] Install/configure PostgreSQL
- [ ] Create `expense_tracker` database
- [ ] Configure SQLAlchemy engine
- [ ] Configure database sessions
- [ ] Connect Expense model
- [ ] Replace in-memory storage
- [ ] Test CRUD with PostgreSQL

## Phase 4 — Improvements

- [ ] Search expenses
- [ ] Filter by category
- [ ] Sort expenses
- [ ] Pagination
- [ ] Better validation
- [ ] Better error handling
- [ ] Expense charts
- [ ] Monthly reports
- [ ] Budget management
- [ ] Income tracking

## Phase 5 — Authentication

- [ ] User registration
- [ ] Login
- [ ] JWT authentication
- [ ] User-specific expenses
- [ ] Protected API routes

## Phase 6 — DevOps

- [ ] Dockerize frontend
- [ ] Dockerize backend
- [ ] Docker Compose
- [ ] Environment configuration
- [ ] GitHub Actions
- [ ] CI/CD pipeline
- [ ] AWS deployment

---

# 🎯 Future Architecture

The long-term goal is:

```text
                         ┌─────────────────┐
                         │  React + Vite   │
                         │    Frontend     │
                         └────────┬────────┘
                                  │
                                  │ REST API
                                  ▼
                         ┌─────────────────┐
                         │     FastAPI     │
                         │     Backend     │
                         └────────┬────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │    SQLAlchemy   │
                         │       ORM       │
                         └────────┬────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │   PostgreSQL    │
                         │    Database     │
                         └─────────────────┘
```

Later, Docker and AWS can be added around this architecture.

---

# 🤝 Contributing

This is primarily a learning project, but improvements and suggestions are welcome.

If you want to experiment with the project:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the frontend and backend.
5. Create a pull request.

---

# 📄 License

This project is intended for learning and portfolio purposes.
