
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from cloudinary.uploader import upload
from cloudinary.exceptions import Error as CloudinaryError

from app.config import get_settings
from app.api.dependencies import require_roles
from app.models import User

router = APIRouter(prefix="/api/admin/uploads", tags=["admin-uploads"])

ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp"}
ALLOWED_VIDEO_TYPES = {"video/mp4", "video/webm", "video/quicktime"}
MAX_IMAGE_SIZE = 10 * 1024 * 1024
MAX_VIDEO_SIZE = 100 * 1024 * 1024


@router.post("")
async def upload_media(
    files: list[UploadFile] = File(...),
    admin: User = Depends(require_roles("admin")),
):
    settings = get_settings()

    if not settings.cloudinary_url:
        raise HTTPException(status_code=503, detail="Cloudinary is not configured.")

    if not files:
        raise HTTPException(status_code=400, detail="No files selected.")

    results = []

    for file in files:
        content_type = file.content_type or ""

        if content_type in ALLOWED_IMAGE_TYPES:
            resource_type = "image"
            max_size = MAX_IMAGE_SIZE
        elif content_type in ALLOWED_VIDEO_TYPES:
            resource_type = "video"
            max_size = MAX_VIDEO_SIZE
        else:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type: {file.filename}",
            )

        content = await file.read()

        if not content:
            raise HTTPException(status_code=400, detail="Empty file.")

        if len(content) > max_size:
            raise HTTPException(
                status_code=413,
                detail=f"File too large: {file.filename}",
            )

        try:
            result = upload(
                content,
                resource_type=resource_type,
                folder="hindavi-arts/products",
                secure=True,
            )
        except CloudinaryError as exc:
            raise HTTPException(
                status_code=502,
                detail="Cloudinary upload failed.",
            ) from exc
        finally:
            await file.close()

        results.append({
            "filename": file.filename,
            "secure_url": result["secure_url"],
            "public_id": result["public_id"],
            "resource_type": resource_type,
        })

    return {"files": results}
