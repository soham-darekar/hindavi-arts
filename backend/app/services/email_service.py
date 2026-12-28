
import smtplib
from email.message import EmailMessage

from app.config import get_settings


def send_registration_otp(email: str, otp: str) -> None:
    settings = get_settings()

    if not settings.smtp_username or not settings.smtp_password:
        raise RuntimeError("SMTP credentials are not configured")

    message = EmailMessage()
    message["Subject"] = "Hindavi Arts - Email Verification OTP"
    message["From"] = settings.smtp_from_email or settings.smtp_username
    message["To"] = email

    message.set_content(
        f"""Hello,

Your Hindavi Arts registration OTP is: {otp}

This OTP is valid for {settings.otp_expiry_minutes} minutes.

Do not share this OTP with anyone.

Regards,
Hindavi Arts Team
"""
    )

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as server:
        server.starttls()
        server.login(settings.smtp_username, settings.smtp_password)
        server.send_message(message)

def send_password_reset_otp(email: str, otp: str) -> None:
    settings = get_settings()

    if not settings.smtp_username or not settings.smtp_password:
        raise RuntimeError("SMTP credentials are not configured")

    message = EmailMessage()
    message["Subject"] = "Hindavi Arts - Password Reset OTP"
    message["From"] = settings.smtp_from_email or settings.smtp_username
    message["To"] = email

    message.set_content(
        f"""Hello,

Your Hindavi Arts password reset OTP is: {otp}

This OTP is valid for {settings.otp_expiry_minutes} minutes.

If you did not request a password reset, please ignore this email.

Do not share this OTP with anyone.

Regards,
Hindavi Arts Team
"""
    )

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as server:
        server.starttls()
        server.login(settings.smtp_username, settings.smtp_password)
        server.send_message(message)
