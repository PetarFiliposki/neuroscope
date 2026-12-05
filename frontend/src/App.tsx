import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./components/layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Topics from "./pages/Topics";
import TemporalAnalysis from "./pages/TemporalAnalysis";
import Anomalies from "./pages/Anomalies";
import Trends from "./pages/Trends";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<DashboardLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/topics" element={<Topics />} />
                    <Route path="/temporal" element={<TemporalAnalysis />} />
                    <Route path="/anomalies" element={<Anomalies />} />
                    <Route path="/trends" element={<Trends />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
