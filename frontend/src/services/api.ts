const API_BASE_URL = "http://localhost:8000";

export async function fetchTopics() {
    const response = await fetch(`${API_BASE_URL}/topics/`);

    if (!response.ok) {
        throw new Error("Failed to fetch topics");
    }

    return response.json();
}

export async function fetchTemporalData() {
    const response = await fetch(`${API_BASE_URL}/temporal/`);

    if (!response.ok) {
        throw new Error("Failed to fetch temporal data");
    }

    return response.json();
}

export async function fetchAnomalies() {
    const response = await fetch(`${API_BASE_URL}/anomalies/`);

    if (!response.ok) {
        throw new Error("Failed to fetch anomalies");
    }

    return response.json();
}

export async function fetchTrends() {
    const response = await fetch(`${API_BASE_URL}/trends/`);

    if (!response.ok) {
        throw new Error("Failed to fetch trends");
    }

    return response.json();
}
