from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.api.routes.topics import router as topics_router
from backend.api.routes.temporal import router as temporal_router
from backend.api.routes.anomalies import router as anomalies_router
from backend.api.routes.trends import router as trends_router

app = FastAPI(
    title="NeuroScope AI",
    description="NLP platform for semantic pattern discovery, topic analysis and anomaly detection",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {
        "message": "NeuroScope AI API is running!"
    }


app.include_router(topics_router)
app.include_router(temporal_router)
app.include_router(anomalies_router)
app.include_router(trends_router)
