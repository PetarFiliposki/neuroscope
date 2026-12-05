import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Layers,
    Clock,
    AlertTriangle,
    TrendingUp,
    Brain
} from "lucide-react";

const navigation = [
    { name: "Overview", path: "/", icon: LayoutDashboard },
    { name: "Topics", path: "/topics", icon: Layers },
    { name: "Temporal Analysis", path: "/temporal", icon: Clock },
    { name: "Anomalies", path: "/anomalies", icon: AlertTriangle },
    { name: "Trends", path: "/trends", icon: TrendingUp }
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Brain size={28} />
                <h2>NeuroScope AI</h2>
            </div>

            <nav className="sidebar-nav">
                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                isActive ? "nav-link active" : "nav-link"
                            }
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;
