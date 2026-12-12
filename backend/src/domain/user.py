from __future__ import annotations

from datetime import UTC, datetime

from sqlalchemy import DateTime, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.domain.base import Base
from src.domain.utils import generate_uuid_string


class User(Base):
    __tablename__ = "users"

    uuid: Mapped[str] = mapped_column(String(32), primary_key=True, default=generate_uuid_string)
    name: Mapped[str] = mapped_column(String, unique=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(UTC), onupdate=lambda: datetime.now(UTC), nullable=False,
    )

    webauthn_credentials = relationship(
        "WebAuthnCredential", back_populates="user", cascade="all, delete-orphan", passive_deletes=True,
    )
    categories = relationship(
        "Category", cascade="all, delete-orphan", passive_deletes=True, overlaps="user",
    )
    expenses = relationship(
        "Expense", cascade="all, delete-orphan", passive_deletes=True, overlaps="user",
    )
