from __future__ import annotations

from datetime import UTC, datetime

from sqlalchemy import DateTime, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column

from src.domain.base import Base


# Association table for many-to-many relationship
class ExpenseCategoryAssociation(Base):
    __tablename__ = "expense_category_association"

    expense_uuid: Mapped[str] = mapped_column(
        String(32), ForeignKey("expenses.uuid", ondelete="CASCADE"), primary_key=True,
    )
    category_uuid: Mapped[str] = mapped_column(
        String(32), ForeignKey("categories.uuid", ondelete="CASCADE"), primary_key=True,
    )
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
