from typing import List

from fastapi import APIRouter, HTTPException, status

from app.schemas.expense import ExpenseCreate, ExpenseResponse, ExpenseUpdate

router = APIRouter(prefix="/expenses", tags=["expenses"])

# Temporary in-memory data store for Phase 1
expenses_db = [
    {
        "id": 1,
        "title": "Groceries",
        "amount": 250.0,
        "category": "Food",
        "date": "2026-08-16",
        "description": "Weekly groceries",
    },
    {
        "id": 2,
        "title": "Train Ticket",
        "amount": 500.0,
        "category": "Travel",
        "date": "2026-08-15",
        "description": "Trip to city",
    },
    {
        "id": 3,
        "title": "Books",
        "amount": 1200.0,
        "category": "Education",
        "date": "2026-08-14",
        "description": "Course books",
    },
]


@router.get("", response_model=List[ExpenseResponse])
def get_expenses():
    return expenses_db


@router.get("/{expense_id}", response_model=ExpenseResponse)
def get_expense(expense_id: int):
    for expense in expenses_db:
        if expense["id"] == expense_id:
            return expense

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Expense with id {expense_id} not found",
    )


@router.post("", response_model=ExpenseResponse, status_code=status.HTTP_201_CREATED)
def create_expense(expense: ExpenseCreate):
    new_expense = {
        "id": (expenses_db[-1]["id"] + 1) if expenses_db else 1,
        "title": expense.title,
        "amount": expense.amount,
        "category": expense.category,
        "date": str(expense.date),
        "description": expense.description,
    }
    expenses_db.append(new_expense)
    return new_expense


@router.put("/{expense_id}", response_model=ExpenseResponse)
def update_expense(expense_id: int, expense_data: ExpenseUpdate):
    for index, expense in enumerate(expenses_db):
        if expense["id"] == expense_id:
            updated_expense = expense.copy()

            if expense_data.title is not None:
                updated_expense["title"] = expense_data.title
            if expense_data.amount is not None:
                updated_expense["amount"] = expense_data.amount
            if expense_data.category is not None:
                updated_expense["category"] = expense_data.category
            if expense_data.date is not None:
                updated_expense["date"] = str(expense_data.date)
            if expense_data.description is not None:
                updated_expense["description"] = expense_data.description

            expenses_db[index] = updated_expense
            return updated_expense

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Expense with id {expense_id} not found",
    )


@router.delete("/{expense_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_expense(expense_id: int):
    for index, expense in enumerate(expenses_db):
        if expense["id"] == expense_id:
            del expenses_db[index]
            return None

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Expense with id {expense_id} not found",
    )
