from fastapi import APIRouter

from backend.services.temporal_service import get_temporal_data

router = APIRouter(
    prefix="/temporal",
    tags=["Temporal Analysis"]
)


@router.get("/")
def get_temporal():
    return get_temporal_data()
