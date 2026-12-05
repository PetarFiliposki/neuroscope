import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
TRENDS_PATH = (PROJECT_ROOT / "data" / "processed" / "topic_trends.csv")

def get_all_trends():
    df = pd.read_csv(TRENDS_PATH)

    df = df.astype(object).where(pd.notna(df), None)

    return df.to_dict(orient="records")
