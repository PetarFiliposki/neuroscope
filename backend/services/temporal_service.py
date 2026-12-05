import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
TEMPORAL_PATH = (PROJECT_ROOT / "data" / "processed" / "temporal_topics.csv")

def get_temporal_data():
    df = pd.read_csv(TEMPORAL_PATH)

    return df.to_dict(orient="records")
