from datetime import date, datetime

from pydantic import BaseModel, EmailStr, Field, ConfigDict


class Token(BaseModel):
    """JWT response sent after login."""

    access_token: str
    token_type: str = "bearer"


class UserCreate(BaseModel):
    """Payload used to register a new user."""

    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=100)


class UserRead(BaseModel):
    """Safe user information returned to the front-end."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    full_name: str
    email: EmailStr
    role: str
    is_active: bool
    created_at: datetime


class CategoryBase(BaseModel):
    """Shared category fields."""

    name: str = Field(min_length=2, max_length=80)
    type: str = Field(pattern="^(income|expense)$")
    color: str = Field(default="#6750A4", max_length=20)
    icon: str = Field(default="tag", max_length=40)


class CategoryCreate(CategoryBase):
    """Payload used to create a category."""


class CategoryRead(CategoryBase):
    """Category sent to the client."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int


class TransactionBase(BaseModel):
    """Shared transaction fields."""

    description: str = Field(min_length=2, max_length=160)
    amount: float = Field(gt=0)
    type: str = Field(pattern="^(income|expense)$")
    movement_date: date
    category_id: int
    notes: str | None = None


class TransactionCreate(TransactionBase):
    """Payload used to create a transaction."""


class TransactionUpdate(BaseModel):
    """Payload used to update a transaction."""

    description: str | None = Field(default=None, min_length=2, max_length=160)
    amount: float | None = Field(default=None, gt=0)
    type: str | None = Field(default=None, pattern="^(income|expense)$")
    movement_date: date | None = None
    category_id: int | None = None
    notes: str | None = None


class TransactionRead(TransactionBase):
    """Transaction with database identifiers."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    category: CategoryRead


class GoalBase(BaseModel):
    """Shared saving goal fields."""

    name: str = Field(min_length=2, max_length=120)
    target_amount: float = Field(gt=0)
    current_amount: float = Field(default=0, ge=0)
    target_date: date
    status: str = Field(default="active", pattern="^(active|completed|paused)$")


class GoalCreate(GoalBase):
    """Payload used to create a goal."""


class GoalUpdate(BaseModel):
    """Payload used to update a goal."""

    name: str | None = Field(default=None, min_length=2, max_length=120)
    target_amount: float | None = Field(default=None, gt=0)
    current_amount: float | None = Field(default=None, ge=0)
    target_date: date | None = None
    status: str | None = Field(default=None, pattern="^(active|completed|paused)$")


class GoalRead(GoalBase):
    """Goal sent to the client."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime


class SummaryStats(BaseModel):
    """Main dashboard statistics."""

    total_income: float
    total_expense: float
    balance: float
    saving_rate: float
    active_goals: int
    completed_goals: int
    average_goal_progress: float


class MonthlyStats(BaseModel):
    """Monthly grouped income and expense point."""

    month: str
    income: float
    expense: float


class CategoryStats(BaseModel):
    """Expense grouped by category."""

    category: str
    total: float
    color: str
