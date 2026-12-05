import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts";

interface MonthlyData {
    date: string;
    articles: number;
}

interface ArticleActivityChartProps {
    data: MonthlyData[];
}

function ArticleActivityChart({ data }: ArticleActivityChartProps) {
    return (
        <ResponsiveContainer width="100%" height={320}>
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                    type="monotone"
                    dataKey="articles"
                    stroke="#7c3aed"
                    strokeWidth={3}
                    dot={false}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}

export default ArticleActivityChart;
