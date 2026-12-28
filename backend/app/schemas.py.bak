from datetime import datetime
from decimal import Decimal
import re

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
    model_validator,
)


def _normalize_phone(value: str | None) -> str | None:
    if value is None:
        return None
    normalized = re.sub(r"[\s().-]", "", value)
    if not re.fullmatch(r"\+?[1-9]\d{7,14}", normalized):
        raise ValueError("Phone number must contain 8â€“15 digits and may start with +")
    return normalized


class CustomerRegister(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: str
    password: str = Field(min_length=8, max_length=128, repr=False)

    @field_validator("full_name")
    @classmethod
    def normalize_name(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Name cannot be empty")
        return value

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        normalized = _normalize_phone(value)
        if normalized is None:
            raise ValueError("Phone number is required")
        return normalized


class SendRegistrationOTP(CustomerRegister):
    pass


class VerifyRegistrationOTP(BaseModel):
    email: EmailStr
    otp: str = Field(min_length=6, max_length=6)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()

    @field_validator("otp")
    @classmethod
    def validate_otp(cls, value: str) -> str:
        if not value.isdigit():
            raise ValueError("OTP must contain exactly 6 digits")
        return value


# FORGOT PASSWORD SCHEMAS

class SendPasswordResetOTP(BaseModel):
    email: EmailStr

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()


class ResetPasswordWithOTP(BaseModel):
    email: EmailStr
    otp: str = Field(min_length=6, max_length=6)
    new_password: str = Field(
        min_length=8,
        max_length=128,
        repr=False,
    )
    confirm_password: str = Field(
        min_length=8,
        max_length=128,
        repr=False,
    )

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()

    @field_validator("otp")
    @classmethod
    def validate_otp(cls, value: str) -> str:
        if not value.isdigit():
            raise ValueError("OTP must contain exactly 6 digits")
        return value

    @model_validator(mode="after")
    def validate_password_match(self):
        if self.new_password != self.confirm_password:
            raise ValueError("Passwords do not match")
        return self


class OTPMessageResponse(BaseModel):
    message: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128, repr=False)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()


class UserRead(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    phone: str | None
    role: str
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserProfileUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=1, max_length=120)
    phone: str | None = None

    @field_validator("full_name")
    @classmethod
    def normalize_name(cls, value: str | None) -> str | None:
        if value is None:
            return None
        value = value.strip()
        if not value:
            raise ValueError("Name cannot be empty")
        return value

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str | None) -> str | None:
        return _normalize_phone(value)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserRead


class ProductRead(BaseModel):
    id: int
    name: str
    sku: str
    description: str
    short_description: str
    category: str
    images: list[str]
    video_url: str | None
    base_price: Decimal
    discount_price: Decimal | None
    tax_percent: Decimal
    stock_quantity: int
    material: str
    weight_grams: Decimal | None
    dimensions: str
    available_colors: list[str]
    available_sizes: list[str]
    customization_enabled: bool
    featured: bool
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ProductList(BaseModel):
    items: list[ProductRead]
    total: int
    limit: int
    offset: int


class HealthRead(BaseModel):
    status: str



# ADMIN PRODUCT MANAGEMENT SCHEMAS

from typing import Literal


class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=180)
    sku: str = Field(min_length=1, max_length=80)
    description: str = ""
    short_description: str = Field(default="", max_length=500)
    category: str = Field(min_length=1, max_length=120)
    images: list[str] = Field(default_factory=list)
    video_url: str | None = Field(default=None, max_length=1000)
    base_price: Decimal = Field(ge=0)
    discount_price: Decimal | None = Field(default=None, ge=0)
    tax_percent: Decimal = Field(default=Decimal("0"), ge=0, le=100)
    stock_quantity: int = Field(default=0, ge=0)
    material: str = Field(default="", max_length=80)
    weight_grams: Decimal | None = Field(default=None, ge=0)
    dimensions: str = Field(default="", max_length=120)
    available_colors: list[str] = Field(default_factory=list)
    available_sizes: list[str] = Field(default_factory=list)
    customization_enabled: bool = False
    featured: bool = False
    status: Literal["draft", "published", "archived"] = "draft"


class ProductUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=180)
    sku: str | None = Field(default=None, min_length=1, max_length=80)
    description: str | None = None
    short_description: str | None = Field(default=None, max_length=500)
    category: str | None = Field(default=None, min_length=1, max_length=120)
    images: list[str] | None = None
    video_url: str | None = Field(default=None, max_length=1000)
    base_price: Decimal | None = Field(default=None, ge=0)
    discount_price: Decimal | None = Field(default=None, ge=0)
    tax_percent: Decimal | None = Field(default=None, ge=0, le=100)
    stock_quantity: int | None = Field(default=None, ge=0)
    material: str | None = Field(default=None, max_length=80)
    weight_grams: Decimal | None = Field(default=None, ge=0)
    dimensions: str | None = Field(default=None, max_length=120)
    available_colors: list[str] | None = None
    available_sizes: list[str] | None = None
    customization_enabled: bool | None = None
    featured: bool | None = None
    status: Literal["draft", "published", "archived"] | None = None
