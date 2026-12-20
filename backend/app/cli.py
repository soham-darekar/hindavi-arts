import getpass
import sys

from pydantic import EmailStr, TypeAdapter, ValidationError

from app.database import SessionLocal
from app.schemas import _normalize_phone
from app.services.auth import AccountAlreadyExists, provision_admin


def create_admin() -> int:
    email_input = input("Admin email: ").strip()
    try:
        email = str(TypeAdapter(EmailStr).validate_python(email_input)).lower()
        full_name = input("Admin name: ").strip()
        phone_input = input("Admin phone (optional): ").strip()
        phone = _normalize_phone(phone_input) if phone_input else None
    except (ValidationError, ValueError) as exc:
        print(f"Invalid admin details: {exc}")
        return 2

    password = getpass.getpass("Admin password (12+ characters): ")
    confirmation = getpass.getpass("Confirm password: ")
    if len(password) < 12:
        print("Password must contain at least 12 characters.")
        return 2
    if password != confirmation:
        print("Passwords do not match.")
        return 2
    if not full_name:
        print("Admin name is required.")
        return 2

    with SessionLocal() as db:
        try:
            provision_admin(db, email, full_name, phone, password)
        except AccountAlreadyExists:
            print("An account with this email already exists.")
            return 1
    print("Admin account created.")
    return 0


if __name__ == "__main__":
    sys.exit(create_admin())
