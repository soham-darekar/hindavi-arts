
import secrets

from argon2 import PasswordHasher
from argon2.exceptions import (
    InvalidHashError,
    VerificationError,
    VerifyMismatchError,
)

otp_hasher = PasswordHasher()


def generate_otp() -> str:
    """Generate a cryptographically secure 6-digit OTP."""
    return f"{secrets.randbelow(1_000_000):06d}"


def hash_otp(otp: str) -> str:
    """Hash OTP before storing it in the database."""
    return otp_hasher.hash(otp)


def verify_otp(otp: str, otp_hash: str) -> bool:
    """Verify entered OTP against its stored hash."""
    try:
        return otp_hasher.verify(otp_hash, otp)
    except (InvalidHashError, VerificationError, VerifyMismatchError):
        return False
