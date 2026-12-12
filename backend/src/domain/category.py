from __future__ import annotations

from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.domain.base import Base
from src.domain.utils import generate_uuid_string


class Category(Base):
    __tablename__ = "categories"

    uuid: Mapped[str] = mapped_column(String(32), primary_key=True, default=generate_uuid_string)
    user_uuid: Mapped[str] = mapped_column(String(32), ForeignKey("users.uuid", ondelete="CASCADE"), nullable=False)
    name: Mapped[str] = mapped_column(String, nullable=False)
    symbol: Mapped[str | None] = mapped_column(String(64), nullable=True)
    position: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    user = relationship("User")

    # Many-to-many relationship
    expenses = relationship(
        "Expense",
        secondary="expense_category_association",
        back_populates="categories",
    )
