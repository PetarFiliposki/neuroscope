from fastapi import APIRouter, HTTPException

from backend.services.topic_service import get_all_topics, get_topic_by_id
from backend.schemas.topic_schema import TopicResponse


router = APIRouter(
    prefix="/topics",
    tags=["Topics"]
)


@router.get("/", response_model=list[TopicResponse])
def get_topics():
    return get_all_topics()


@router.get("/{cluster_id}", response_model=TopicResponse)
def get_topic(cluster_id: int):
    topic = get_topic_by_id(cluster_id)

    if topic is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found"
        )

    return topic
