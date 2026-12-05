import pandas as pd
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
ANOMALIES_PATH = (PROJECT_ROOT / "data" / "processed" / "topic_anomalies.csv")

def get_all_anomalies():
    df = pd.read_csv(ANOMALIES_PATH)

    df = df.astype(object).where(pd.notna(df), None)

    return df.to_dict(orient="records")
