from typing import Optional

# This file is intentionally prepared for future PostgreSQL use.
# For Phase 1, we are not connecting to any database.
# The app uses temporary in-memory storage in app/routers/expenses.py.

DATABASE_URL: Optional[str] = None

# Later, this can be changed to something like:
# DATABASE_URL = "postgresql://username:password@localhost:5432/expense_tracker"
# and then SQLAlchemy engine/session configuration can be added here.
