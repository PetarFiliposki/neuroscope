from pydantic import BaseModel

class AnomalyResponse(BaseModel):
    date: str
    topic_name: str
    articles_count: int
    rolling_median: float
    rolling_mad: float
    deviation: float
    modified_z_score: float
    anomaly_type: str
