from fastapi import APIRouter

from backend.services.trend_service import get_all_trends

router = APIRouter(
    prefix="/trends",
    tags=["Topic Trends"]
)


@router.get("/")
def get_trends():
    return get_all_trends()
