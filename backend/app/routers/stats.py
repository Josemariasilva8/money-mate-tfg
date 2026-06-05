from collections import defaultdict
from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.deps import get_current_active_user
from app.models import Goal, Transaction, User
from app.schemas import CategoryStats, MonthlyStats, SummaryStats

router = APIRouter(prefix="/stats", tags=["stats"])


def _month_key(value: date) -> str:
    """Format a date as YYYY-MM for chart grouping."""
    return f"{value.year:04d}-{value.month:02d}"


@router.get("/summary", response_model=SummaryStats)
def summary(db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> SummaryStats:
    """Calculate dashboard totals for the authenticated user."""
    transactions = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    goals = db.query(Goal).filter(Goal.user_id == current_user.id).all()

    total_income = sum(item.amount for item in transactions if item.type == "income")
    total_expense = sum(item.amount for item in transactions if item.type == "expense")
    balance = total_income - total_expense
    saving_rate = round((balance / total_income) * 100, 2) if total_income else 0
    active_goals = len([goal for goal in goals if goal.status == "active"])
    completed_goals = len([goal for goal in goals if goal.status == "completed"])
    progress_values = [(goal.current_amount / goal.target_amount) * 100 for goal in goals if goal.target_amount > 0]
    average_goal_progress = round(sum(progress_values) / len(progress_values), 2) if progress_values else 0

    return SummaryStats(
        total_income=round(total_income, 2),
        total_expense=round(total_expense, 2),
        balance=round(balance, 2),
        saving_rate=saving_rate,
        active_goals=active_goals,
        completed_goals=completed_goals,
        average_goal_progress=average_goal_progress,
    )


@router.get("/monthly", response_model=list[MonthlyStats])
def monthly(months: int = Query(default=6, ge=1, le=24), db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> list[MonthlyStats]:
    """Group income and expenses by month for chart rendering."""
    transactions = db.query(Transaction).filter(Transaction.user_id == current_user.id).all()
    grouped: dict[str, dict[str, float]] = defaultdict(lambda: {"income": 0, "expense": 0})
    for transaction in transactions:
        key = _month_key(transaction.movement_date)
        grouped[key][transaction.type] += transaction.amount

    last_keys = sorted(grouped.keys())[-months:]
    return [MonthlyStats(month=key, income=round(grouped[key]["income"], 2), expense=round(grouped[key]["expense"], 2)) for key in last_keys]


@router.get("/categories", response_model=list[CategoryStats])
def category_expenses(db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> list[CategoryStats]:
    """Group expenses by category for the authenticated user."""
    transactions = (
        db.query(Transaction)
        .options(joinedload(Transaction.category))
        .filter(Transaction.user_id == current_user.id, Transaction.type == "expense")
        .all()
    )
    grouped: dict[str, dict[str, float | str]] = {}
    for transaction in transactions:
        name = transaction.category.name
        if name not in grouped:
            grouped[name] = {"total": 0.0, "color": transaction.category.color}
        grouped[name]["total"] = float(grouped[name]["total"]) + transaction.amount

    return [CategoryStats(category=name, total=round(float(data["total"]), 2), color=str(data["color"])) for name, data in grouped.items()]
