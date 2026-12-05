from pydantic import BaseModel

class TopicResponse(BaseModel):
    cluster: int
    topic_name: str
    keywords: str
    articles_count: int
