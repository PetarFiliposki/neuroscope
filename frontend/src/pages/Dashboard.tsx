import { useEffect, useState } from "react";
import {
    fetchTopics,
    fetchTemporalData,
    fetchAnomalies,
    fetchTrends
} from "../services/api";
import type { Topic } from "../types";
import ArticleActivityChart from "../components/charts/ArticleActivityChart";
import {
    Activity,
    Layers,
    FileText,
    TrendingUp,
    AlertTriangle
} from "lucide-react";

interface Trend {
    topic_name: string;
    trend: string;
}

interface TemporalRecord {
    date: string;
    [key: string]: string | number;
}

function Dashboard() {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [temporal, setTemporal] = useState<TemporalRecord[]>([]);
    const [anomalies, setAnomalies] = useState<unknown[]>([]);
    const [trends, setTrends] = useState<Trend[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([
            fetchTopics(),
            fetchTemporalData(),
            fetchAnomalies(),
            fetchTrends()
        ])
            .then(([topicsData, temporalData, anomaliesData, trendsData]) => {
                setTopics(topicsData);
                setTemporal(temporalData);
                setAnomalies(anomaliesData);
                setTrends(trendsData);
            })
            .catch(() => setError("Failed to load dashboard data"))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
    return <div className="dashboard-page">Loading dashboard...</div>;
    }
    if (error) {
    return <div className="dashboard-page">{error}</div>;
    }

    const totalArticles = topics.reduce(
        (sum, topic) => sum + topic.articles_count,
        0
    );

    const increasingTopics = trends.filter(
        (item) => item.trend === "Increasing"
    ).length;

    const monthlyData = temporal.map((row) => {
        const total = Object.entries(row)
            .filter(([key]) => key !== "date")
            .reduce((sum, [, value]) => sum + Number(value || 0), 0);

        return {
            date: row.date,
            articles: total
        };
    });

    const topTopics = [...topics]
        .sort((a, b) => b.articles_count - a.articles_count)
        .slice(0, 5);

    const stats = [
        {
            title: "Total Topics",
            value: topics.length.toLocaleString(),
            icon: Layers,
            color: "purple"
        },
        {
            title: "Clustered Articles",
            value: totalArticles.toLocaleString(),
            icon: FileText,
            color: "blue"
        },
        {
            title: "Anomalies Detected",
            value: anomalies.length.toLocaleString(),
            icon: AlertTriangle,
            color: "orange"
        },
        {
            title: "Increasing Trends",
            value: increasingTopics.toLocaleString(),
            icon: TrendingUp,
            color: "green"
        }
    ];

    return (
        <div className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <h1>Overview</h1>
                    <p>Insights into your semantic analysis</p>
                </div>
            </div>

            <div className="stats-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div className="stat-card" key={stat.title}>
                            <div className={`stat-icon ${stat.color}`}>
                                <Icon size={22} />
                            </div>

                            <div>
                                <p className="stat-title">{stat.title}</p>
                                <h2>{stat.value}</h2>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="dashboard-section chart-section">
                <div className="section-heading">
                    <div>
                        <h2>Article Activity Over Time</h2>
                        <p>Monthly article volume across discovered topics</p>
                    </div>

                    <Activity size={22} />
                </div>

                <div className="chart-container">
                    <ArticleActivityChart data={monthlyData} />
                </div>
            </div>

            <div className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h2>Top Topics</h2>
                        <p>Topics with the highest number of articles</p>
                    </div>
                </div>

                <div className="top-topics-list">
                    {topTopics.map((topic, index) => (
                        <div className="top-topic-row" key={topic.cluster}>
                            <span className="topic-rank">{index + 1}</span>

                            <div className="top-topic-info">
                                <h3>{topic.topic_name}</h3>
                                <p>
                                    {topic.keywords
                                        .split(",")
                                        .slice(0, 5)
                                        .join(", ")}
                                </p>
                            </div>

                            <span className="top-topic-count">
                                {topic.articles_count.toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
