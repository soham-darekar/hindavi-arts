from contextlib import asynccontextmanager

import cloudinary
from app.api.routes.uploads import router as admin_uploads_router
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, select, text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.config import get_settings
from app.api.routes.auth import router as auth_router
from app.api.routes.users import router as users_router
from app.api.routes.products import router as admin_products_router
from app.api.routes.uploads import router as admin_uploads_router
from app.database import engine, get_db
from app.models import Product
from app.schemas import HealthRead, ProductList

settings = get_settings()

if settings.cloudinary_url:
    cloudinary.config(cloudinary_url=settings.cloudinary_url, secure=True)


@asynccontextmanager
async def lifespan(_: FastAPI):
    yield
    engine.dispose()


app = FastAPI(
    title="Hindavi Arts API",
    version="0.1.0",
    description="Backend API for Hindavi Arts storefront and administration.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(admin_products_router)
app.include_router(admin_uploads_router)

@app.get("/api/health", response_model=HealthRead, tags=["health"])
def health() -> HealthRead:
    return HealthRead(status="ok")


@app.get("/api/health/ready", response_model=HealthRead, tags=["health"])
def readiness(db: Session = Depends(get_db)) -> HealthRead:
    try:
        db.execute(text("SELECT 1"))
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=503, detail="Database is not ready") from exc
    return HealthRead(status="ready")


@app.get("/api/products", response_model=ProductList, tags=["products"])
def list_products(
    q: str | None = Query(default=None, max_length=120),
    category: str | None = Query(default=None, max_length=120),
    limit: int = Query(default=24, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
) -> ProductList:
    filters = [Product.status == "published"]
    if q:
        search = f"%{q.strip()}%"
        filters.append(Product.name.ilike(search) | Product.short_description.ilike(search))
    if category:
        filters.append(Product.category == category)

    total = db.scalar(select(func.count()).select_from(Product).where(*filters)) or 0
    items = db.scalars(
        select(Product)
        .where(*filters)
        .order_by(Product.featured.desc(), Product.created_at.desc())
        .limit(limit)
        .offset(offset)
    ).all()
    return ProductList(items=items, total=total, limit=limit, offset=offset)

