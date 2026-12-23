from fastapi import APIRouter, status
from fastapi.responses import JSONResponse

from app.db.session import check_database_connection

router = APIRouter()


@router.get("/health", status_code=status.HTTP_200_OK)
def health_check() -> dict[str, str]:
    """Verify the FastAPI service is running."""
    return {"status": "ok"}


@router.get("/health/db")
def database_health_check() -> JSONResponse:
    """Verify PostgreSQL connectivity via SELECT 1 without exposing sensitive details."""
    if check_database_connection():
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={"status": "ok", "database": "connected"},
        )
    return JSONResponse(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        content={"status": "error", "database": "unavailable"},
    )
