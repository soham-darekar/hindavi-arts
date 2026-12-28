from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.api.dependencies import require_roles
from app.database import get_db
from app.models import Product, User
from app.schemas import ProductCreate, ProductUpdate, ProductRead, ProductList

router = APIRouter(prefix="/api/admin/products", tags=["admin-products"])


@router.get("", response_model=ProductList)
def get_admin_products(
    limit: int = Query(default=100, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
    admin: User = Depends(require_roles("admin")),
):
    total = db.scalar(select(func.count()).select_from(Product)) or 0
    items = db.scalars(
        select(Product)
        .order_by(Product.created_at.desc())
        .limit(limit)
        .offset(offset)
    ).all()

    return ProductList(items=items, total=total, limit=limit, offset=offset)


@router.post("", response_model=ProductRead, status_code=status.HTTP_201_CREATED)
def create_admin_product(
    product_data: ProductCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_roles("admin")),
):
    product = Product(**product_data.model_dump())
    db.add(product)

    try:
        db.commit()
        db.refresh(product)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="SKU already exists.")

    return product


@router.put("/{product_id}", response_model=ProductRead)
def update_admin_product(
    product_id: int,
    changes: ProductUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_roles("admin")),
):
    product = db.get(Product, product_id)

    if product is None:
        raise HTTPException(status_code=404, detail="Product not found.")

    for field, value in changes.model_dump(exclude_unset=True).items():
        setattr(product, field, value)

    try:
        db.commit()
        db.refresh(product)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="SKU already exists or product data conflicts.")

    return product


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_admin_product(
    product_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_roles("admin")),
):
    product = db.get(Product, product_id)

    if product is None:
        raise HTTPException(status_code=404, detail="Product not found.")

    db.delete(product)
    db.commit()
