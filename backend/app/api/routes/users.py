from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user, require_roles
from app.database import get_db
from app.models import User
from app.schemas import UserProfileUpdate, UserRead

router = APIRouter(prefix="/api", tags=["users"])


@router.get("/users/me", response_model=UserRead)
def get_profile(user: User = Depends(get_current_user)) -> UserRead:
    return UserRead.model_validate(user)


@router.patch("/users/me", response_model=UserRead)
def update_profile(
    changes: UserProfileUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> UserRead:
    for field in changes.model_fields_set:
        setattr(user, field, getattr(changes, field))
    db.add(user)
    db.commit()
    db.refresh(user)
    return UserRead.model_validate(user)


@router.get("/customer/me", response_model=UserRead)
def customer_only_profile(
    user: User = Depends(require_roles("customer")),
) -> UserRead:
    return UserRead.model_validate(user)


@router.get("/admin/me", response_model=UserRead)
def admin_only_profile(
    user: User = Depends(require_roles("admin")),
) -> UserRead:
    return UserRead.model_validate(user)
