from __future__ import annotations

import enum
from datetime import UTC, datetime

from sqlalchemy import CheckConstraint, DateTime, Enum, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.domain.base import Base
from src.domain.utils import generate_uuid_string


class VibeSocial(enum.StrEnum):
    SOLO = "SOLO"
    WITH_SOMEONE = "WITH_SOMEONE"


class VibePlanning(enum.StrEnum):
    ROUTINE = "ROUTINE"
    SPONTANEOUS = "SPONTANEOUS"


class VibeNecessity(enum.StrEnum):
    NEEDED = "NEEDED"
    WANTED = "WANTED"


class Expense(Base):
    __tablename__ = "expenses"
    __table_args__ = (
        CheckConstraint("amount > 0", name="check_amount_positive"),
    )

    uuid: Mapped[str] = mapped_column(String(32), primary_key=True, default=generate_uuid_string)
    user_uuid: Mapped[str] = mapped_column(String(32), ForeignKey("users.uuid", ondelete="CASCADE"), nullable=False)
    name: Mapped[str] = mapped_column(String, nullable=False)
    amount: Mapped[int] = mapped_column(Integer, nullable=False)
    expensed_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
    recurring_expense_uuid: Mapped[str | None] = mapped_column(
        String(32),
        ForeignKey("recurring_expenses.uuid", ondelete="SET NULL"),
        nullable=True,
    )
    vibe_social: Mapped[VibeSocial | None] = mapped_column(
        Enum(VibeSocial, name="vibe_social"), nullable=True,
    )
    vibe_planning: Mapped[VibePlanning | None] = mapped_column(
        Enum(VibePlanning, name="vibe_planning"), nullable=True,
    )
    vibe_necessity: Mapped[VibeNecessity | None] = mapped_column(
        Enum(VibeNecessity, name="vibe_necessity"), nullable=True,
    )
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(UTC), onupdate=lambda: datetime.now(UTC), nullable=False,
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)

    user = relationship("User")
    recurring_expense = relationship("RecurringExpense")

    # Many-to-many relationship
    categories = relationship(
        "Category",
        secondary="expense_category_association",
        back_populates="expenses",
    )
