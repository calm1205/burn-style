from __future__ import annotations

from datetime import UTC, datetime

from sqlalchemy import DateTime, LargeBinary, String
from sqlalchemy.orm import Mapped, mapped_column

from src.domain.base import Base


class WebAuthnChallenge(Base):
    """register/signinの options→verify 間でchallengeを共有するための一時保存。

    サーバーレスでインメモリ共有が成立しないためDBで橋渡しする。
    """

    __tablename__ = "webauthn_challenges"

    name: Mapped[str] = mapped_column(String, primary_key=True)
    challenge: Mapped[bytes] = mapped_column(LargeBinary, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC), nullable=False)
