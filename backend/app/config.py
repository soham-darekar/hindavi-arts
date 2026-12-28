from functools import lru_cache
from pathlib import Path
from urllib.parse import quote, unquote

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import make_url


class Settings(BaseSettings):
    database_url: str
    jwt_secret_key: str
    jwt_access_token_minutes: int = 30
    jwt_issuer: str = "hindavi-arts-api"
    jwt_audience: str = "hindavi-arts"
    frontend_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    cloudinary_url: str | None = None

    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_username: str | None = None
    smtp_password: str | None = None
    smtp_from_email: str | None = None

    otp_expiry_minutes: int = 5
    otp_resend_seconds: int = 60
    otp_max_attempts: int = 5

    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_username: str | None = None
    smtp_password: str | None = None
    smtp_from_email: str | None = None

    otp_expiry_minutes: int = 5
    otp_resend_seconds: int = 60
    otp_max_attempts: int = 5
    model_config = SettingsConfigDict(
        env_file=Path(__file__).resolve().parents[1] / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @field_validator("database_url")
    @classmethod
    def normalize_database_url(cls, value: str) -> str:
        value = value.strip()
        if value.startswith("postgres://"):
            value = value.replace("postgres://", "postgresql+psycopg://", 1)
        elif value.startswith("postgresql://"):
            value = value.replace("postgresql://", "postgresql+psycopg://", 1)

        parsed = make_url(value)
        if parsed.host and "@" in parsed.host:
            scheme, separator, remainder = value.partition("://")
            authority, path_separator, path = remainder.partition("/")
            user_info, at_separator, host_port = authority.rpartition("@")
            username, colon_separator, password = user_info.partition(":")
            if not all((separator, at_separator, colon_separator, username, host_port)):
                raise ValueError("DATABASE_URL has an invalid PostgreSQL authority")
            encoded_password = quote(unquote(password), safe="")
            authority = f"{username}:{encoded_password}@{host_port}"
            value = f"{scheme}://{authority}"
            if path_separator:
                value += f"/{path}"
            parsed = make_url(value)

        if parsed.get_backend_name() != "postgresql":
            raise ValueError("DATABASE_URL must use PostgreSQL")
        if parsed.host and (
            parsed.host.endswith(".pooler.supabase.com")
            or parsed.host.endswith(".supabase.co")
        ):
            query = dict(parsed.query)
            query.setdefault("sslmode", "require")
            parsed = parsed.set(query=query)
        return parsed.render_as_string(hide_password=False)

    @field_validator("jwt_secret_key")
    @classmethod
    def validate_jwt_secret(cls, value: str) -> str:
        if len(value.encode("utf-8")) < 32:
            raise ValueError("JWT_SECRET_KEY must contain at least 32 bytes")
        return value

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.frontend_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
