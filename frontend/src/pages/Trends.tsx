import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";
import { useEffect, useMemo, useState } from "react";
import { fetchTrends } from "../services/api";
import {
    TrendingUp,
    TrendingDown,
    Minus,
    Search
} from "lucide-react";

interface TrendRecord {
    topic_name: string;
    first_half_average: number;
    second_half_average: number;
    trend: string;
}

function Trends() {
    const [trends, setTrends] = useState<TrendRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchTrends()
            .then((data: TrendRecord[]) => {
                setTrends(data);
            })
            .catch(() => {
                setError("Failed to load trends");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const increasing = trends.filter(
        (item) => item.trend.toLowerCase() === "increasing"
    ).length;

    const decreasing = trends.filter(
        (item) => item.trend.toLowerCase() === "decreasing"
    ).length;

    const stable = trends.filter(
        (item) => item.trend.toLowerCase() === "stable"
    ).length;

    const filteredTrends = useMemo(() => {
        return trends.filter((item) =>
            item.topic_name
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [trends, search]);
    const chartData = useMemo(() => {
    return [...trends]
        .sort((a, b) =>
            Math.max(b.first_half_average, b.second_half_average) -
            Math.max(a.first_half_average, a.second_half_average)
        )
        .slice(0, 10)
        .map((item) => ({
            topic: item.topic_name,
            firstHalf: item.first_half_average,
            secondHalf: item.second_half_average
        }));
    }, [trends]);
    if (loading) {
        return (
            <div className="trends-page">
                Loading trends...
            </div>
        );
    }

    if (error) {
        return (
            <div className="trends-page">
                {error}
            </div>
        );
    }

    return (
        <div className="trends-page">
            <div className="dashboard-heading">
                <div>
                    <h1>Topic Trends</h1>
                    <p>
                        Analyze how topic activity changes over time
                    </p>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon green">
                        <TrendingUp size={22} />
                    </div>
                    <div>
                        <p className="stat-title">
                            Increasing Trends
                        </p>
                        <h2>{increasing}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon red">
                        <TrendingDown size={22} />
                    </div>
                    <div>
                        <p className="stat-title">
                            Decreasing Trends
                        </p>
                        <h2>{decreasing}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon orange">
                        <Minus size={22} />
                    </div>
                    <div>
                        <p className="stat-title">
                            Stable Trends
                        </p>
                        <h2>{stable}</h2>
                    </div>
                </div>
            </div>
            <div className="dashboard-section">
    <div className="section-heading">
        <div>
            <h2>Topic Activity Comparison</h2>
            <p>
                First Half vs Second Half Average
                (Top 10 Topics)
            </p>
        </div>
    </div>

    <div className="trend-chart">
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
            >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis type="number" />

                <YAxis
                    type="category"
                    dataKey="topic"
                    width={200}
                    tick={{ fontSize: 11 }}
                />

                <Tooltip />
                <Legend />

                <Bar
                    dataKey="firstHalf"
                    name="First Half Average"
                    fill="#8884d8"
                />

                <Bar
                    dataKey="secondHalf"
                    name="Second Half Average"
                    fill="#82ca9d"
                />
            </BarChart>
        </ResponsiveContainer>
    </div>
</div>
            <div className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h2>All Topic Trends</h2>
                        <p>
                            Comparison of average topic activity
                            between the first and second half of the dataset
                        </p>
                    </div>
                </div>

                <div className="anomaly-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search topics..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="anomaly-table-wrapper">
                    <table className="anomaly-table">
                        <thead>
                            <tr>
                                <th>Topic Name</th>
                                <th>Trend</th>
                                <th>First Half Average</th>
                                <th>Second Half Average</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTrends.map((item, index) => (
                                <tr key={`${item.topic_name}-${index}`}>
                                    <td>{item.topic_name}</td>
                                    <td>{item.trend}</td>
                                    <td>
                                        {item.first_half_average.toFixed(2)}
                                    </td>
                                    <td>
                                        {item.second_half_average.toFixed(2)}
                                    </td>
                                </tr>
                            ))}

                            {filteredTrends.length === 0 && (
                                <tr>
                                    <td colSpan={4}>
                                        No topics found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="anomaly-results">
                    Showing {filteredTrends.length} of {trends.length} topics
                </p>
            </div>
        </div>
    );
}

export default Trends;
