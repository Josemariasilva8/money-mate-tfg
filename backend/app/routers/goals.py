from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_current_active_user
from app.models import Goal, User
from app.schemas import GoalCreate, GoalRead, GoalUpdate

router = APIRouter(prefix="/goals", tags=["goals"])


@router.get("", response_model=list[GoalRead])
def list_goals(db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> list[Goal]:
    """List all saving goals owned by the authenticated user."""
    return db.query(Goal).filter(Goal.user_id == current_user.id).order_by(Goal.status, Goal.target_date).all()


@router.post("", response_model=GoalRead, status_code=status.HTTP_201_CREATED)
def create_goal(payload: GoalCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> Goal:
    """Create a saving goal for the authenticated user."""
    if payload.current_amount > payload.target_amount:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Current amount cannot exceed target")
    goal = Goal(**payload.model_dump(), user_id=current_user.id)
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return goal


@router.put("/{goal_id}", response_model=GoalRead)
def update_goal(goal_id: int, payload: GoalUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> Goal:
    """Update a saving goal owned by the authenticated user."""
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == current_user.id).first()
    if goal is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal not found")

    data = payload.model_dump(exclude_unset=True)
    target_amount = data.get("target_amount", goal.target_amount)
    current_amount = data.get("current_amount", goal.current_amount)
    if current_amount > target_amount:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Current amount cannot exceed target")

    for key, value in data.items():
        setattr(goal, key, value)
    db.commit()
    db.refresh(goal)
    return goal


@router.delete("/{goal_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_goal(goal_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> None:
    """Delete a saving goal owned by the authenticated user."""
    goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == current_user.id).first()
    if goal is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal not found")
    db.delete(goal)
    db.commit()
