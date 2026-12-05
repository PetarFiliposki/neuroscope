import { Search, Bell } from "lucide-react";

function Navbar() {
    return (
        <header className="navbar">
            <div>
                <h2>Analytics Dashboard</h2>
                <p>Explore semantic patterns and topic insights</p>
            </div>

            <div className="navbar-actions">
                <button className="icon-button">
                    <Search size={20} />
                </button>

                <button className="icon-button">
                    <Bell size={20} />
                </button>
            </div>
        </header>
    );
}

export default Navbar;
