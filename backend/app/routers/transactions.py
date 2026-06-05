from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload

from app.crud_helpers import owned_category
from app.database import get_db
from app.deps import get_current_active_user
from app.models import Transaction, User
from app.schemas import TransactionCreate, TransactionRead, TransactionUpdate

router = APIRouter(prefix="/transactions", tags=["transactions"])


@router.get("", response_model=list[TransactionRead])
def list_transactions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
    from_date: date | None = None,
    to_date: date | None = None,
    transaction_type: str | None = Query(default=None, pattern="^(income|expense)$"),
    limit: int = Query(default=50, ge=1, le=200),
) -> list[Transaction]:
    """List the current user's transactions with optional filters."""
    query = db.query(Transaction).options(joinedload(Transaction.category)).filter(Transaction.user_id == current_user.id)
    if from_date:
        query = query.filter(Transaction.movement_date >= from_date)
    if to_date:
        query = query.filter(Transaction.movement_date <= to_date)
    if transaction_type:
        query = query.filter(Transaction.type == transaction_type)
    return query.order_by(Transaction.movement_date.desc(), Transaction.id.desc()).limit(limit).all()


@router.post("", response_model=TransactionRead, status_code=status.HTTP_201_CREATED)
def create_transaction(payload: TransactionCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> Transaction:
    """Create a transaction after validating ownership of its category."""
    category = owned_category(db, payload.category_id, current_user.id)
    if category is None or category.type != payload.type:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid category for this transaction type")

    transaction = Transaction(**payload.model_dump(), user_id=current_user.id)
    db.add(transaction)
    db.commit()
    db.refresh(transaction)
    return db.query(Transaction).options(joinedload(Transaction.category)).filter(Transaction.id == transaction.id).first()


@router.put("/{transaction_id}", response_model=TransactionRead)
def update_transaction(transaction_id: int, payload: TransactionUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> Transaction:
    """Update a transaction owned by the current user."""
    transaction = db.query(Transaction).filter(Transaction.id == transaction_id, Transaction.user_id == current_user.id).first()
    if transaction is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Transaction not found")

    data = payload.model_dump(exclude_unset=True)
    new_type = data.get("type", transaction.type)
    new_category_id = data.get("category_id", transaction.category_id)
    category = owned_category(db, new_category_id, current_user.id)
    if category is None or category.type != new_type:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid category for this transaction type")

    for key, value in data.items():
        setattr(transaction, key, value)
    db.commit()
    db.refresh(transaction)
    return db.query(Transaction).options(joinedload(Transaction.category)).filter(Transaction.id == transaction.id).first()


@router.delete("/{transaction_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_transaction(transaction_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)) -> None:
    """Delete a transaction owned by the current user."""
    transaction = db.query(Transaction).filter(Transaction.id == transaction_id, Transaction.user_id == current_user.id).first()
    if transaction is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Transaction not found")
    db.delete(transaction)
    db.commit()
