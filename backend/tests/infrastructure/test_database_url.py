from src.infrastructure.database import use_psycopg2_driver


def test_postgresql_url_uses_psycopg2_driver() -> None:
    url = "postgresql://user:pass@host/db"
    assert use_psycopg2_driver(url) == "postgresql+psycopg2://user:pass@host/db"


def test_postgres_scheme_uses_psycopg2_driver() -> None:
    url = "postgres://user:pass@host/db"
    assert use_psycopg2_driver(url) == "postgresql+psycopg2://user:pass@host/db"


def test_explicit_psycopg2_url_is_unchanged() -> None:
    url = "postgresql+psycopg2://user:pass@host/db"
    assert use_psycopg2_driver(url) == url
