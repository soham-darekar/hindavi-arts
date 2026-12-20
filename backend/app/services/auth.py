from datetime import datetime, timedelta, timezone
import secrets

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerificationError, VerifyMismatchError
from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.config import get_settings
from app.models import Admin, Customer, User
from app.schemas import CustomerRegister

password_hasher = PasswordHasher()
_dummy_password_hash = password_hasher.hash(secrets.token_urlsafe(32))


class AccountAlreadyExists(Exception):
    pass


def hash_password(password: str) -> str:
    return password_hasher.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return password_hasher.verify(password_hash, password)
    except (InvalidHashError, VerificationError, VerifyMismatchError):
        return False


def create_access_token(user: User) -> tuple[str, int]:
    settings = get_settings()
    now = datetime.now(timezone.utc)
    expires_in = settings.jwt_access_token_minutes * 60
    payload = {
        "sub": str(user.id),
        "role": user.role,
        "iat": now,
        "exp": now + timedelta(seconds=expires_in),
        "iss": settings.jwt_issuer,
        "aud": settings.jwt_audience,
    }
    token = jwt.encode(payload, settings.jwt_secret_key, algorithm="HS256")
    return token, expires_in


def decode_access_token(token: str) -> dict | None:
    settings = get_settings()
    try:
        return jwt.decode(
            token,
            settings.jwt_secret_key,
            algorithms=["HS256"],
            issuer=settings.jwt_issuer,
            audience=settings.jwt_audience,
            options={"require": ["sub", "role", "iat", "exp", "iss", "aud"]},
        )
    except jwt.InvalidTokenError:
        return None


def create_customer(db: Session, registration: CustomerRegister) -> Customer:
    existing = db.scalar(select(User.id).where(User.email == registration.email))
    if existing is not None:
        raise AccountAlreadyExists

    customer = Customer(
        email=registration.email,
        full_name=registration.full_name,
        phone=registration.phone,
        password_hash=hash_password(registration.password),
        is_active=True,
    )
    db.add(customer)
    try:
        db.commit()
        db.refresh(customer)
    except IntegrityError as exc:
        db.rollback()
        raise AccountAlreadyExists from exc
    return customer


def authenticate_user(db: Session, email: str, password: str, role: str) -> User:
    user = db.scalar(select(User).where(User.email == email.lower()))
    stored_hash = user.password_hash if user is not None else _dummy_password_hash
    password_matches = verify_password(password, stored_hash)

    if (
        user is None
        or not password_matches
        or not user.is_active
        or user.role != role
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


def provision_admin(db: Session, email: str, full_name: str, phone: str | None, password: str) -> Admin:
    existing = db.scalar(select(User.id).where(User.email == email.lower()))
    if existing is not None:
        raise AccountAlreadyExists
    admin = Admin(
        email=email.lower(),
        full_name=full_name.strip(),
        phone=phone,
        password_hash=hash_password(password),
        is_active=True,
    )
    db.add(admin)
    try:
        db.commit()
        db.refresh(admin)
    except IntegrityError as exc:
        db.rollback()
        raise AccountAlreadyExists from exc
    return admin
