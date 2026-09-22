import {
    Bell,
    LogOut,
    UserCircle,
    Menu
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../utils/auth";

function Navbar({ onMenuClick }) {

    const navigate = useNavigate();
    const user = getUser();

    return (
        <header className="top-navbar">

            <div className="navbar-left">

                <button
                    className="mobile-menu"
                    onClick={onMenuClick}
                >
                    <Menu size={22} />
                </button>

                <div
                    className="navbar-logo"
                    onClick={() => navigate("/")}
                >
                    <div className="logo-icon">
                        R
                    </div>

                    <div>
                        <h2>ResolveNow</h2>
                        <span>Service Desk</span>
                    </div>
                </div>

            </div>

            <div className="navbar-right">

                <button
                    className="icon-button"
                    onClick={() =>
                        navigate("/notifications")
                    }
                >
                    <Bell size={20} />
                </button>

                <div className="user-info">

                    <UserCircle size={30} />

                    <div>
                        <strong>
                            {user?.name || "User"}
                        </strong>

                        <small>
                            {user?.role || "CUSTOMER"}
                        </small>
                    </div>

                </div>

                <button
                    className="logout-button"
                    onClick={logout}
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>

        </header>
    );
}

export default Navbar;