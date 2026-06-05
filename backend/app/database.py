from collections.abc import Generator
from pathlib import Path

from sqlalchemy import create_engine, event, text
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

from app.config import settings

# SQLite stores the local database in backend/data.
if settings.database_url.startswith("sqlite"):
    Path("data").mkdir(exist_ok=True)
    connect_args = {"check_same_thread": False}
else:
    connect_args = {}

engine = create_engine(settings.database_url, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


@event.listens_for(Engine, "connect")
def enable_sqlite_foreign_keys(dbapi_connection, connection_record) -> None:
    """Enable foreign key checks in SQLite connections."""
    cursor = dbapi_connection.cursor()
    try:
        cursor.execute("PRAGMA foreign_keys=ON")
    finally:
        cursor.close()


def get_db() -> Generator[Session, None, None]:
    """Provide a database session to FastAPI dependencies."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_integrity_triggers() -> None:
    """Create database triggers that protect financial data integrity.

    SQLite is used for local execution, so triggers are defined with SQLite
    syntax. In production with PostgreSQL the same rules can be migrated with
    PL/pgSQL functions if required by the teacher.
    """
    if not settings.database_url.startswith("sqlite"):
        return

    statements = [
        """
        CREATE TRIGGER IF NOT EXISTS trg_transactions_amount_insert
        BEFORE INSERT ON transactions
        FOR EACH ROW
        WHEN NEW.amount <= 0
        BEGIN
            SELECT RAISE(ABORT, 'transaction_amount_must_be_positive');
        END;
        """,
        """
        CREATE TRIGGER IF NOT EXISTS trg_transactions_amount_update
        BEFORE UPDATE OF amount ON transactions
        FOR EACH ROW
        WHEN NEW.amount <= 0
        BEGIN
            SELECT RAISE(ABORT, 'transaction_amount_must_be_positive');
        END;
        """,
        """
        CREATE TRIGGER IF NOT EXISTS trg_goals_amount_insert
        BEFORE INSERT ON goals
        FOR EACH ROW
        WHEN NEW.target_amount <= 0 OR NEW.current_amount < 0 OR NEW.current_amount > NEW.target_amount
        BEGIN
            SELECT RAISE(ABORT, 'invalid_goal_amounts');
        END;
        """,
        """
        CREATE TRIGGER IF NOT EXISTS trg_goals_amount_update
        BEFORE UPDATE OF target_amount, current_amount ON goals
        FOR EACH ROW
        WHEN NEW.target_amount <= 0 OR NEW.current_amount < 0 OR NEW.current_amount > NEW.target_amount
        BEGIN
            SELECT RAISE(ABORT, 'invalid_goal_amounts');
        END;
        """,
        """
        CREATE TRIGGER IF NOT EXISTS trg_goals_complete
        AFTER UPDATE OF current_amount ON goals
        FOR EACH ROW
        WHEN NEW.current_amount >= NEW.target_amount
        BEGIN
            UPDATE goals SET status = 'completed' WHERE id = NEW.id;
        END;
        """,
    ]

    with engine.begin() as connection:
        for statement in statements:
            connection.execute(text(statement))
