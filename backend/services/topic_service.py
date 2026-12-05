import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
TOPICS_PATH = (PROJECT_ROOT / "data" / "processed" / "cluster_topics.csv")

def get_all_topics():
    df = pd.read_csv(TOPICS_PATH)

    topics = df[
        ["cluster", "topic_name", "keywords", "articles_count"]
    ]

    return topics.to_dict(orient="records")


def get_topic_by_id(cluster_id: int):
    df = pd.read_csv(TOPICS_PATH)

    topic = df[df["cluster"] == cluster_id]

    if topic.empty:
        return None

    return topic[
        ["cluster", "topic_name", "keywords", "articles_count"]
    ].iloc[0].to_dict()
