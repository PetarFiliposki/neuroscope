# NeuroScope AI

**An End-to-End NLP Analytics Platform for Spatio-Temporal News Analysis**

NeuroScope AI is an NLP-powered analytics platform designed to discover topics, analyze their evolution over time, identify emerging trends, and detect unusual activity in news articles.

The platform combines machine learning, natural language processing, a REST API, and an interactive web dashboard to transform large collections of news articles into meaningful insights.

## Key Features

- **Topic Modeling:** Automatically groups news articles into topics using semantic embeddings and clustering.
- **Topic Exploration:** Displays discovered topics, keywords, and article counts.
- **Temporal Analysis:** Tracks topic activity and frequency over time.
- **Trend Detection:** Identifies increasing, decreasing, and stable topics.
- **Anomaly Detection:** Detects unusual spikes in topic activity.
- **Interactive Dashboard:** Provides visual insights through charts, statistics, and searchable tables.
- **REST API:** Exposes analytical results through FastAPI endpoints.

## Tech Stack

### Machine Learning & NLP
- Python
- PyTorch
- Hugging Face
- Sentence Transformers
- BERTopic
- UMAP
- HDBSCAN
- scikit-learn
- Pandas
- NumPy

### Backend
- FastAPI
- Python
- REST API

### Frontend
- React
- TypeScript
- Vite
- Recharts
- Lucide React

### Development & Deployment
- Git
- GitHub
- Docker (planned)

## Project Architecture

The project consists of three main components:

1. **NLP Processing Pipeline:** Processes news articles, generates semantic embeddings, discovers topics, and performs temporal analysis.
2. **FastAPI Backend:** Provides REST endpoints for accessing topics, trends, temporal data, and anomalies.
3. **React Dashboard:** Fetches data from the backend and displays interactive visualizations.

## Dataset

The project uses the **SpatioTemporal News Corpus** from Hugging Face:

[Artur-B/SpatioTemporal-News-Corpus](https://huggingface.co/datasets/Artur-B/SpatioTemporal-News-Corpus)

The analysis focuses on the United Kingdom (UK) subset.

Dataset characteristics:
- Approximately 76,102 original records.
- Covers January 2017 – December 2021.
- Contains publication dates, article text, and location information.

The original dataset is not stored directly in this GitHub repository because of its size.

### Downloading the Dataset

1. Visit the Hugging Face dataset page.
2. Download the UK dataset file (`data_uk.csv`).
3. Place it in the following directory:

```text
data/
└── raw/
    └── data_uk.csv
```

## Machine Learning Pipeline

The NLP workflow consists of the following stages:

1. **Data Cleaning:** Removes duplicate and invalid records and prepares the article text.
2. **Text Preprocessing:** Cleans and normalizes news articles.
3. **Semantic Embeddings:** Uses the `all-MiniLM-L6-v2` Sentence Transformer model to generate 384-dimensional embeddings.
4. **Dimensionality Reduction:** Applies UMAP to reduce embedding dimensions.
5. **Topic Clustering:** Uses HDBSCAN to discover groups of semantically related articles.
6. **Topic Representation:** Extracts representative keywords for each discovered topic.
7. **Temporal Analysis:** Aggregates topic activity by month.
8. **Trend Analysis:** Classifies topics based on changes in their activity over time.
9. **Anomaly Detection:** Identifies unusual increases in topic frequency using rolling statistical measures.

## Results

The analysis produced the following results:

- **55,880** cleaned news articles.
- **55,088** unique article texts.
- **521** discovered topic clusters.
- **521** topics included in temporal analysis.
- **232** increasing topics.
- **246** decreasing topics.
- **43** stable topics.
- **243** detected high upward anomalies.

These results are based on the current UK dataset analysis.

## Project Structure

```text
NeuroScope/
│
├── backend/
│   ├── api/
│   │   └── routes/
│   ├── schemas/
│   ├── services/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
│
├── data/
│   ├── raw/
│   ├── processed/
│   └── embeddings/
│
├── models/
├── notebooks/
├── tests/
├── .gitignore
└── README.md
```

## Running the Application

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd NeuroScope
```

### 2. Set Up the Backend

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn pandas numpy
```

Start the backend:

```bash
uvicorn backend.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in the terminal.

## API Endpoints

The backend provides the following endpoints:

| Endpoint | Description |
|---|---|
| `/` | API health check |
| `/topics/` | Retrieves discovered topics |
| `/topics/{cluster_id}` | Retrieves a specific topic |
| `/temporal/` | Retrieves monthly topic activity |
| `/trends/` | Retrieves topic trend classifications |
| `/anomalies/` | Retrieves detected anomalies |

## Future Improvements

- Docker-based deployment.
- Automated data ingestion and preprocessing.
- Additional NLP evaluation metrics.
- More advanced anomaly detection methods.
- Expanded temporal and geographical analysis.
- Improved topic labeling and interpretation.

## Author

Developed as an end-to-end NLP analytics project combining machine learning, backend development, and interactive frontend visualization.
