from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.schemas import CustomerRegister, LoginRequest, TokenResponse, UserRead
from app.services.auth import (
    AccountAlreadyExists,
    authenticate_user,
    create_access_token,
    create_customer,
)

router = APIRouter(prefix="/api/auth", tags=["authentication"])


def _token_response(user: User) -> TokenResponse:
    token, expires_in = create_access_token(user)
    return TokenResponse(
        access_token=token,
        expires_in=expires_in,
        user=UserRead.model_validate(user),
    )


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register_customer(registration: CustomerRegister, db: Session = Depends(get_db)) -> TokenResponse:
    try:
        customer = create_customer(db, registration)
    except AccountAlreadyExists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists",
        ) from None
    return _token_response(customer)


@router.post("/customer/login", response_model=TokenResponse)
def customer_login(credentials: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    customer = authenticate_user(db, str(credentials.email), credentials.password, "customer")
    return _token_response(customer)


@router.post("/admin/login", response_model=TokenResponse)
def admin_login(credentials: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    admin = authenticate_user(db, str(credentials.email), credentials.password, "admin")
    return _token_response(admin)
