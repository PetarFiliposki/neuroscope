from fastapi import APIRouter

from backend.services.anomaly_service import get_all_anomalies

router = APIRouter(
    prefix="/anomalies",
    tags=["Anomaly Detection"]
)


@router.get("/")
def get_anomalies():
    return get_all_anomalies()
