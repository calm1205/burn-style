from __future__ import annotations

from datetime import UTC, datetime

from sqlalchemy import DateTime, ForeignKey, Integer, LargeBinary, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.domain.base import Base
from src.domain.utils import generate_uuid_string


class WebAuthnCredential(Base):
    __tablename__ = "webauthn_credentials"

    uuid: Mapped[str] = mapped_column(String(32), primary_key=True, default=generate_uuid_string)
    user_uuid: Mapped[str] = mapped_column(String(32), ForeignKey("users.uuid", ondelete="CASCADE"), nullable=False)
    credential_id: Mapped[bytes] = mapped_column(LargeBinary, unique=True, nullable=False)
    credential_public_key: Mapped[bytes] = mapped_column(LargeBinary, nullable=False)
    sign_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    transports: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(UTC), onupdate=lambda: datetime.now(UTC), nullable=False,
    )

    user = relationship("User", back_populates="webauthn_credentials")
