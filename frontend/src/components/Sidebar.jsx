import {
    LayoutDashboard,
    FilePlus,
    ClipboardList,
    Bell,
    UserCheck,
    Settings,
    Users,
    X
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose, role }) {

    const customerLinks = [
        {
            path: "/dashboard",
            label: "Dashboard",
            icon: <LayoutDashboard size={19} />
        },
        {
            path: "/file-complaint",
            label: "File Complaint",
            icon: <FilePlus size={19} />
        },
        {
            path: "/my-complaints",
            label: "My Complaints",
            icon: <ClipboardList size={19} />
        },
        {
            path: "/assignments",
            label: "Assignments",
            icon: <UserCheck size={19} />
        },
        {
            path: "/notifications",
            label: "Notifications",
            icon: <Bell size={19} />
        }
    ];

    const adminLinks = [
        {
            path: "/admin",
            label: "Admin Dashboard",
            icon: <LayoutDashboard size={19} />
        },
        {
            path: "/manage-complaints",
            label: "Manage Complaints",
            icon: <ClipboardList size={19} />
        },
        {
            path: "/notifications",
            label: "Notifications",
            icon: <Bell size={19} />
        },
        {
            path: "/users",
            label: "Users",
            icon: <Users size={19} />
        }
    ];

    const links =
        role === "ADMIN"
            ? adminLinks
            : customerLinks;

    return (
        <>
            <div
                className={`sidebar-overlay ${
                    isOpen ? "show" : ""
                }`}
                onClick={onClose}
            />

            <aside
                className={`sidebar ${
                    isOpen ? "open" : ""
                }`}
            >

                <div className="sidebar-header">

                    <div>
                        <span>MENU</span>
                    </div>

                    <button
                        className="sidebar-close"
                        onClick={onClose}
                    >
                        <X size={20} />
                    </button>

                </div>

                <nav>

                    {links.map((link) => (

                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `sidebar-link ${
                                    isActive
                                        ? "active"
                                        : ""
                                }`
                            }
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </NavLink>

                    ))}

                </nav>

                <div className="sidebar-footer">

                    <Settings size={18} />

                    <span>ResolveNow v1.0</span>

                </div>

            </aside>
        </>
    );
}

export default Sidebar;