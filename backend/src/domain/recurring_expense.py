from __future__ import annotations

import enum
from datetime import UTC, date, datetime

from sqlalchemy import (
    CheckConstraint,
    Date,
    DateTime,
    Enum,
    ForeignKey,
    Integer,
    String,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.domain.base import Base
from src.domain.utils import generate_uuid_string


class IntervalUnit(enum.StrEnum):
    WEEK = "WEEK"
    MONTH = "MONTH"


class RecurringExpense(Base):
    __tablename__ = "recurring_expenses"
    __table_args__ = (
        CheckConstraint("amount > 0", name="check_recurring_expense_amount_positive"),
        CheckConstraint("interval_count > 0", name="check_recurring_expense_interval_count_positive"),
    )

    uuid: Mapped[str] = mapped_column(String(32), primary_key=True, default=generate_uuid_string)
    user_uuid: Mapped[str] = mapped_column(String(32), ForeignKey("users.uuid", ondelete="CASCADE"), nullable=False)
    name: Mapped[str] = mapped_column(String, nullable=False)
    amount: Mapped[int] = mapped_column(Integer, nullable=False)
    category_uuid: Mapped[str] = mapped_column(
        String(32), ForeignKey("categories.uuid", ondelete="CASCADE"), nullable=False,
    )
    interval_unit: Mapped[IntervalUnit] = mapped_column(
        Enum(IntervalUnit, name="interval_unit"), nullable=False,
    )
    interval_count: Mapped[int] = mapped_column(Integer, nullable=False)
    start_date: Mapped[date] = mapped_column(Date, nullable=False)
    end_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(UTC), onupdate=lambda: datetime.now(UTC), nullable=False,
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)

    user = relationship("User")
    category = relationship("Category")
