from datetime import date, timedelta

from app.crud_helpers import create_default_categories
from app.database import Base, SessionLocal, create_integrity_triggers, engine
from app.models import Category, Goal, Transaction, User
from app.security import get_password_hash


def run_seed() -> None:
    """Create demo data so the project can be tested quickly."""
    Base.metadata.create_all(bind=engine)
    create_integrity_triggers()
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.email == "demo@moneymate.local").first()
        if user is None:
            user = User(
                full_name="Alumno Demo",
                email="demo@moneymate.local",
                hashed_password=get_password_hash("Demo1234!"),
            )
            db.add(user)
            db.commit()
            db.refresh(user)
            create_default_categories(db, user)

        categories = db.query(Category).filter(Category.user_id == user.id).all()
        by_name = {category.name: category for category in categories}
        if db.query(Transaction).filter(Transaction.user_id == user.id).count() == 0:
            today = date.today()
            sample_transactions = [
                Transaction(description="Nomina junio", amount=1350, type="income", movement_date=today - timedelta(days=4), category_id=by_name["Nomina"].id, user_id=user.id),
                Transaction(description="Proyecto freelance", amount=220, type="income", movement_date=today - timedelta(days=18), category_id=by_name["Extra"].id, user_id=user.id),
                Transaction(description="Compra semanal", amount=63.40, type="expense", movement_date=today - timedelta(days=3), category_id=by_name["Comida"].id, user_id=user.id),
                Transaction(description="Abono transporte", amount=21.80, type="expense", movement_date=today - timedelta(days=9), category_id=by_name["Transporte"].id, user_id=user.id),
                Transaction(description="Cine y cena", amount=34.50, type="expense", movement_date=today - timedelta(days=14), category_id=by_name["Ocio"].id, user_id=user.id),
                Transaction(description="Internet casa", amount=39.99, type="expense", movement_date=today - timedelta(days=20), category_id=by_name["Hogar"].id, user_id=user.id),
            ]
            db.add_all(sample_transactions)

        if db.query(Goal).filter(Goal.user_id == user.id).count() == 0:
            db.add_all([
                Goal(name="Fondo de emergencia", target_amount=1000, current_amount=420, target_date=date.today() + timedelta(days=150), user_id=user.id),
                Goal(name="Portatil nuevo", target_amount=850, current_amount=210, target_date=date.today() + timedelta(days=90), user_id=user.id),
            ])
        db.commit()
        print("Seed completed. Login: demo@moneymate.local / Demo1234!")
    finally:
        db.close()


if __name__ == "__main__":
    run_seed()
