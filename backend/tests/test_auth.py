import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.dependencies import get_db
from app.main import app
from app.models import Admin, User
from app.services.auth import hash_password


@pytest.fixture
def client():
    test_engine = create_engine(
        "sqlite+pysqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    User.__table__.create(test_engine)
    test_sessions = sessionmaker(bind=test_engine, autoflush=False, expire_on_commit=False)

    def override_get_db():
        with test_sessions() as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db
    with test_sessions() as session:
        session.add(
            Admin(
                email="admin@example.com",
                full_name="Test Admin",
                phone=None,
                password_hash=hash_password("admin-test-password-2026"),
                is_active=True,
            )
        )
        session.commit()

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
    test_engine.dispose()


def test_customer_register_login_and_profile(client):
    registration = {
        "full_name": "  Test Customer ",
        "email": "CUSTOMER@example.com",
        "phone": "+91 (76666) 65758",
        "password": "customer-test-password-2026",
    }
    response = client.post("/api/auth/register", json=registration)
    assert response.status_code == 201
    account = response.json()
    assert account["user"]["email"] == "customer@example.com"
    assert account["user"]["full_name"] == "Test Customer"
    assert account["user"]["phone"] == "+917666665758"
    assert account["user"]["role"] == "customer"
    assert "password_hash" not in account["user"]
    assert "password" not in account["user"]

    headers = {"Authorization": f"Bearer {account['access_token']}"}
    profile = client.get("/api/users/me", headers=headers)
    assert profile.status_code == 200
    assert profile.json()["email"] == "customer@example.com"
    assert client.get("/api/admin/me", headers=headers).status_code == 403

    updated = client.patch(
        "/api/users/me",
        headers=headers,
        json={"full_name": "Updated Customer", "phone": "76666657558"},
    )
    assert updated.status_code == 200
    assert updated.json()["full_name"] == "Updated Customer"
    assert updated.json()["phone"] == "76666657558"

    login = client.post(
        "/api/auth/customer/login",
        json={"email": "customer@example.com", "password": registration["password"]},
    )
    assert login.status_code == 200
    assert login.json()["user"]["role"] == "customer"


def test_invalid_credentials_and_protected_endpoint(client):
    response = client.post(
        "/api/auth/customer/login",
        json={"email": "admin@example.com", "password": "admin-test-password-2026"},
    )
    assert response.status_code == 401

    response = client.post(
        "/api/auth/customer/login",
        json={"email": "nobody@example.com", "password": "not-the-right-password"},
    )
    assert response.status_code == 401
    assert client.get("/api/users/me").status_code == 401


def test_admin_login_and_role_protected_endpoint(client):
    response = client.post(
        "/api/auth/admin/login",
        json={"email": "admin@example.com", "password": "admin-test-password-2026"},
    )
    assert response.status_code == 200
    account = response.json()
    assert account["user"]["role"] == "admin"
    assert "password_hash" not in account["user"]

    headers = {"Authorization": f"Bearer {account['access_token']}"}
    assert client.get("/api/admin/me", headers=headers).status_code == 200
    assert client.get("/api/customer/me", headers=headers).status_code == 403


def test_admin_registration_is_not_public(client):
    response = client.post(
        "/api/auth/admin/register",
        json={
            "full_name": "Public Admin",
            "email": "public-admin@example.com",
            "phone": "+917666665758",
            "password": "not-allowed-password-2026",
        },
    )
    assert response.status_code == 404


def test_registration_validates_phone_and_password(client):
    response = client.post(
        "/api/auth/register",
        json={
            "full_name": "Invalid Customer",
            "email": "invalid@example.com",
            "phone": "phone-number",
            "password": "short",
        },
    )
    assert response.status_code == 422
