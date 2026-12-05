import { useEffect, useMemo, useState } from "react";
import { fetchAnomalies } from "../services/api";
import { AlertTriangle, Search } from "lucide-react";

type AnomalyRecord = Record<
    string,
    string | number | boolean | null
>;

function Anomalies() {
    const [anomalies, setAnomalies] = useState<AnomalyRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchAnomalies()
            .then((data: AnomalyRecord[]) => {
                setAnomalies(data);
            })
            .catch(() => {
                setError("Failed to load anomalies");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const columns = useMemo(() => {
        if (anomalies.length === 0) return [];
        return Object.keys(anomalies[0]);
    }, [anomalies]);

    const filteredAnomalies = anomalies.filter((anomaly) =>
        Object.values(anomaly).some((value) =>
            String(value ?? "")
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    if (loading) {
        return (
            <div className="anomalies-page">
                Loading anomalies...
            </div>
        );
    }

    if (error) {
        return (
            <div className="anomalies-page">
                {error}
            </div>
        );
    }

    return (
        <div className="anomalies-page">
            <div className="dashboard-heading">
                <div>
                    <h1>Anomaly Detection</h1>
                    <p>
                        Explore unusual increases in topic activity
                    </p>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon orange">
                        <AlertTriangle size={22} />
                    </div>

                    <div>
                        <p className="stat-title">
                            Anomalies Detected
                        </p>
                        <h2>
                            {anomalies.length.toLocaleString()}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h2>Detected Anomalies</h2>
                        <p>
                            Unusual topic activity identified by the
                            anomaly detection algorithm
                        </p>
                    </div>
                </div>

                <div className="anomaly-search">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search anomalies..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="anomaly-table-wrapper">
                    <table className="anomaly-table">
                        <thead>
                            <tr>
                                {columns.map((column) => (
                                    <th key={column}>
                                        {column.replace(/_/g, " ")}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {filteredAnomalies.map((anomaly, index) => (
                                <tr key={index}>
                                    {columns.map((column) => (
                                        <td key={column}>
                                            {String(anomaly[column] ?? "-")}
                                        </td>
                                    ))}
                                </tr>
                            ))}

                            {filteredAnomalies.length === 0 && (
                                <tr>
                                    <td colSpan={columns.length || 1}>
                                        No anomalies found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="anomaly-results">
                    Showing {filteredAnomalies.length} of{" "}
                    {anomalies.length} anomalies
                </p>
            </div>
        </div>
    );
}

export default Anomalies;
