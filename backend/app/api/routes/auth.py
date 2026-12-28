
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.config import get_settings
from app.database import get_db
from app.models import (
    Customer,
    PendingRegistration,
    PasswordResetOTP,
    User,
)
from app.schemas import (
    LoginRequest,
    OTPMessageResponse,
    SendRegistrationOTP,
    SendPasswordResetOTP,
    ResetPasswordWithOTP,
    TokenResponse,
    UserRead,
    VerifyRegistrationOTP,
)
from app.services.auth import (
    authenticate_user,
    create_access_token,
    hash_password,
)
from app.services.email_service import (
    send_registration_otp,
    send_password_reset_otp,
)
from app.services.otp_service import generate_otp, hash_otp, verify_otp

router = APIRouter(prefix="/api/auth", tags=["authentication"])


def _token_response(user: User) -> TokenResponse:
    token, expires_in = create_access_token(user)
    return TokenResponse(
        access_token=token,
        expires_in=expires_in,
        user=UserRead.model_validate(user),
    )


# CUSTOMER REGISTRATION - SEND OTP

@router.post(
    "/register/send-otp",
    response_model=OTPMessageResponse,
)
def send_registration_code(
    registration: SendRegistrationOTP,
    db: Session = Depends(get_db),
) -> OTPMessageResponse:

    settings = get_settings()
    now = datetime.now(timezone.utc)
    email = str(registration.email)

    existing_user = db.scalar(
        select(User.id).where(User.email == email)
    )

    if existing_user is not None:
        raise HTTPException(
            status_code=409,
            detail="An account with this email already exists",
        )

    pending = db.scalar(
        select(PendingRegistration)
        .where(PendingRegistration.email == email)
        .with_for_update()
    )

    if pending is not None:
        elapsed = (now - pending.last_sent_at).total_seconds()

        if elapsed < settings.otp_resend_seconds:
            remaining = int(settings.otp_resend_seconds - elapsed) + 1
            raise HTTPException(
                status_code=429,
                detail=f"Please wait {remaining} seconds before requesting another OTP",
            )

    otp = generate_otp()

    try:
        if pending is None:
            pending = PendingRegistration(
                email=email,
                full_name=registration.full_name,
                phone=registration.phone,
                password_hash=hash_password(registration.password),
                otp_hash=hash_otp(otp),
                expires_at=now + timedelta(
                    minutes=settings.otp_expiry_minutes
                ),
                last_sent_at=now,
                attempts=0,
            )
            db.add(pending)
        else:
            pending.full_name = registration.full_name
            pending.phone = registration.phone
            pending.password_hash = hash_password(registration.password)
            pending.otp_hash = hash_otp(otp)
            pending.expires_at = now + timedelta(
                minutes=settings.otp_expiry_minutes
            )
            pending.last_sent_at = now
            pending.attempts = 0

        db.flush()
        send_registration_otp(email, otp)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to send verification email. Please try again later.",
        ) from None

    return OTPMessageResponse(
        message="Verification OTP sent to your email."
    )


# CUSTOMER REGISTRATION - VERIFY OTP

@router.post(
    "/register/verify-otp",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
)
def verify_registration_code(
    verification: VerifyRegistrationOTP,
    db: Session = Depends(get_db),
) -> TokenResponse:

    settings = get_settings()
    now = datetime.now(timezone.utc)
    email = str(verification.email)

    pending = db.scalar(
        select(PendingRegistration)
        .where(PendingRegistration.email == email)
        .with_for_update()
    )

    if pending is None:
        raise HTTPException(
            status_code=404,
            detail="Registration request not found. Please request a new OTP.",
        )

    if pending.expires_at <= now:
        db.delete(pending)
        db.commit()
        raise HTTPException(
            status_code=400,
            detail="OTP has expired. Please request a new OTP.",
        )

    if pending.attempts >= settings.otp_max_attempts:
        raise HTTPException(
            status_code=429,
            detail="Maximum OTP attempts reached. Please request a new OTP.",
        )

    if not verify_otp(verification.otp, pending.otp_hash):
        pending.attempts += 1
        db.commit()

        if pending.attempts >= settings.otp_max_attempts:
            raise HTTPException(
                status_code=429,
                detail="Maximum OTP attempts reached. Please request a new OTP.",
            )

        raise HTTPException(
            status_code=400,
            detail="Invalid OTP.",
        )

    existing_user = db.scalar(
        select(User.id).where(User.email == email)
    )

    if existing_user is not None:
        db.delete(pending)
        db.commit()
        raise HTTPException(
            status_code=409,
            detail="An account with this email already exists",
        )

    customer = Customer(
        email=pending.email,
        full_name=pending.full_name,
        phone=pending.phone,
        password_hash=pending.password_hash,
        is_active=True,
    )

    try:
        db.add(customer)
        db.delete(pending)
        db.commit()
        db.refresh(customer)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="An account with this email already exists",
        ) from None

    return _token_response(customer)


# FORGOT PASSWORD - SEND OTP

@router.post(
    "/password/forgot/send-otp",
    response_model=OTPMessageResponse,
)
def send_password_reset_code(
    request: SendPasswordResetOTP,
    db: Session = Depends(get_db),
) -> OTPMessageResponse:

    settings = get_settings()
    now = datetime.now(timezone.utc)
    email = str(request.email)

    generic_message = (
        "If an eligible account exists, a password reset OTP "
        "will be sent to the registered email."
    )

    customer = db.scalar(
        select(Customer)
        .where(Customer.email == email)
    )

    # Do not reveal whether an email is registered.
    if customer is None or not customer.is_active:
        return OTPMessageResponse(message=generic_message)

    pending = db.scalar(
        select(PasswordResetOTP)
        .where(PasswordResetOTP.email == email)
        .with_for_update()
    )

    if pending is not None:
        elapsed = (now - pending.last_sent_at).total_seconds()

        if elapsed < settings.otp_resend_seconds:
            return OTPMessageResponse(message=generic_message)

    otp = generate_otp()

    try:
        if pending is None:
            pending = PasswordResetOTP(
                email=email,
                otp_hash=hash_otp(otp),
                expires_at=now + timedelta(
                    minutes=settings.otp_expiry_minutes
                ),
                last_sent_at=now,
                attempts=0,
            )
            db.add(pending)
        else:
            pending.otp_hash = hash_otp(otp)
            pending.expires_at = now + timedelta(
                minutes=settings.otp_expiry_minutes
            )
            pending.last_sent_at = now
            pending.attempts = 0

        db.flush()
        send_password_reset_otp(email, otp)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to send password reset email. Please try again later.",
        ) from None

    return OTPMessageResponse(message=generic_message)


# FORGOT PASSWORD - VERIFY OTP AND RESET PASSWORD

@router.post(
    "/password/forgot/reset",
    response_model=OTPMessageResponse,
)
def reset_customer_password(
    request: ResetPasswordWithOTP,
    db: Session = Depends(get_db),
) -> OTPMessageResponse:

    settings = get_settings()
    now = datetime.now(timezone.utc)
    email = str(request.email)

    pending = db.scalar(
        select(PasswordResetOTP)
        .where(PasswordResetOTP.email == email)
        .with_for_update()
    )

    if pending is None:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired reset request. Please request a new OTP.",
        )

    if pending.expires_at <= now:
        db.delete(pending)
        db.commit()
        raise HTTPException(
            status_code=400,
            detail="OTP has expired. Please request a new OTP.",
        )

    if pending.attempts >= settings.otp_max_attempts:
        raise HTTPException(
            status_code=429,
            detail="Maximum OTP attempts reached. Please request a new OTP.",
        )

    if not verify_otp(request.otp, pending.otp_hash):
        pending.attempts += 1
        db.commit()

        if pending.attempts >= settings.otp_max_attempts:
            raise HTTPException(
                status_code=429,
                detail="Maximum OTP attempts reached. Please request a new OTP.",
            )

        raise HTTPException(
            status_code=400,
            detail="Invalid OTP.",
        )

    customer = db.scalar(
        select(Customer)
        .where(Customer.email == email)
        .with_for_update()
    )

    if customer is None or not customer.is_active:
        db.delete(pending)
        db.commit()
        raise HTTPException(
            status_code=400,
            detail="Unable to reset password. Please request a new OTP.",
        )

    try:
        customer.password_hash = hash_password(request.new_password)
        db.delete(pending)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Unable to reset password. Please try again.",
        ) from None

    return OTPMessageResponse(
        message="Password reset successfully. Please login with your new password."
    )


# CUSTOMER LOGIN

@router.post("/customer/login", response_model=TokenResponse)
def customer_login(
    credentials: LoginRequest,
    db: Session = Depends(get_db),
) -> TokenResponse:

    customer = authenticate_user(
        db,
        str(credentials.email),
        credentials.password,
        "customer",
    )

    return _token_response(customer)


# ADMIN LOGIN

@router.post("/admin/login", response_model=TokenResponse)
def admin_login(
    credentials: LoginRequest,
    db: Session = Depends(get_db),
) -> TokenResponse:

    admin = authenticate_user(
        db,
        str(credentials.email),
        credentials.password,
        "admin",
    )

    return _token_response(admin)

