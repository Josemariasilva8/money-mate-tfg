from sqlalchemy.orm import Session

from app.models import Category, User

DEFAULT_CATEGORIES = [
    {"name": "Nomina", "type": "income", "color": "#2E7D32", "icon": "cash"},
    {"name": "Extra", "type": "income", "color": "#00897B", "icon": "plus"},
    {"name": "Comida", "type": "expense", "color": "#EF6C00", "icon": "food"},
    {"name": "Transporte", "type": "expense", "color": "#1565C0", "icon": "bus"},
    {"name": "Ocio", "type": "expense", "color": "#8E24AA", "icon": "gamepad"},
    {"name": "Hogar", "type": "expense", "color": "#6D4C41", "icon": "home"},
]


def create_default_categories(db: Session, user: User) -> None:
    """Create the default income and expense categories for a new user."""
    for item in DEFAULT_CATEGORIES:
        db.add(Category(user_id=user.id, **item))
    db.commit()


def owned_category(db: Session, category_id: int, user_id: int) -> Category | None:
    """Return a category only when it belongs to the authenticated user."""
    return db.query(Category).filter(Category.id == category_id, Category.user_id == user_id).first()
