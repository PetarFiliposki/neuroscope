import { useEffect, useMemo, useState } from "react";
import { fetchTemporalData } from "../services/api";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts";
import { Activity, CalendarDays } from "lucide-react";

interface TemporalRecord {
    date: string;
    [key: string]: string | number;
}

function TemporalAnalysis() {
    const [temporal, setTemporal] = useState<TemporalRecord[]>([]);
    const [selectedTopic, setSelectedTopic] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchTemporalData()
            .then((data: TemporalRecord[]) => {
                setTemporal(data);

                const firstRecord = data[0];
                if (firstRecord) {
                    const firstTopic = Object.keys(firstRecord).find(
                        (key) => key !== "date"
                    );

                    if (firstTopic) {
                        setSelectedTopic(firstTopic);
                    }
                }
            })
            .catch(() => {
                setError("Failed to load temporal data");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const topics = useMemo(() => {
        if (temporal.length === 0) return [];

        return Object.keys(temporal[0]).filter(
            (key) => key !== "date"
        );
    }, [temporal]);

    const chartData = useMemo(() => {
        return temporal.map((record) => ({
            date: record.date,
            articles: Number(record[selectedTopic] || 0)
        }));
    }, [temporal, selectedTopic]);

    const totalArticles = chartData.reduce(
        (sum, item) => sum + item.articles,
        0
    );

    if (loading) {
        return (
            <div className="temporal-page">
                Loading temporal data...
            </div>
        );
    }

    if (error) {
        return (
            <div className="temporal-page">
                {error}
            </div>
        );
    }

    return (
        <div className="temporal-page">
            <div className="dashboard-heading">
                <div>
                    <h1>Temporal Analysis</h1>
                    <p>
                        Explore how topics change over time
                    </p>
                </div>
            </div>

            <div className="temporal-stats">
                <div className="stat-card">
                    <div className="stat-icon purple">
                        <CalendarDays size={22} />
                    </div>
                    <div>
                        <p className="stat-title">Total Months</p>
                        <h2>{temporal.length}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon blue">
                        <Activity size={22} />
                    </div>
                    <div>
                        <p className="stat-title">
                            Articles for Selected Topic
                        </p>
                        <h2>{totalArticles.toLocaleString()}</h2>
                    </div>
                </div>
            </div>

            <div className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h2>Topic Activity Over Time</h2>
                        <p>
                            Monthly article distribution for the selected topic
                        </p>
                    </div>
                </div>

                <div className="topic-selector">
                    <label htmlFor="topic-select">
                        Select Topic
                    </label>

                    <select
                        id="topic-select"
                        value={selectedTopic}
                        onChange={(e) =>
                            setSelectedTopic(e.target.value)
                        }
                    >
                        {topics.map((topic) => (
                            <option key={topic} value={topic}>
                                {topic}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="chart-container">
                    {selectedTopic && (
                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="articles"
                                    name="Articles"
                                    stroke="#7c3aed"
                                    strokeWidth={3}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TemporalAnalysis;
