import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    ClipboardList,
    FilePlus,
    UserCheck
} from "lucide-react";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";

function Dashboard() {

    const navigate = useNavigate();

    const storedUser = localStorage.getItem("user");
    const [complaints, setComplaints] = useState([]);
    const [loadingComplaints, setLoadingComplaints] = useState(true);
    let user = null;

    if (storedUser) {
        try {
            user = JSON.parse(storedUser);
        } catch {
            user = null;
        }
    }


    useEffect(() => {

        const token =
            localStorage.getItem("token");


        if (!token || !localStorage.getItem("user")) {

            navigate("/login");

            return;
        }


    }, [navigate]);

    useEffect(() => {
        const loadComplaints = async () => {
            try {
                const response = await api.get("/api/complaints");
                const email = user?.email?.toLowerCase();
                const customerComplaints = email
                    ? response.data.filter(
                          (complaint) =>
                              complaint.email?.toLowerCase() === email
                      )
                    : [];

                setComplaints(
                    customerComplaints.sort(
                        (first, second) =>
                            new Date(second.createdAt || 0) -
                            new Date(first.createdAt || 0)
                    )
                );
            } catch (error) {
                console.error("Unable to load complaints:", error);
            } finally {
                setLoadingComplaints(false);
            }
        };

        if (user?.email) {
            loadComplaints();
        }
    }, [user?.email]);


    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };


    return (

        <div className="dashboard">

            <header className="dashboard-header">

                <div>

                    <h1>
                        ResolveNow
                    </h1>

                    <span>
                        Customer dashboard
                    </span>

                </div>


                <div className="user-section">

                    <div>

                        <strong>
                            {user?.name || "Customer"}
                        </strong>

                        <small>{user?.email}</small>

                    </div>


                    <button
                        onClick={logout}
                    >
                        Sign out
                    </button>

                </div>

            </header>


            <main className="dashboard-content">

                <section className="welcome-card">

                    <div>

                        <h2>
                            Hello, {user?.name || "there"}
                        </h2>

                        <p>
                            Keep track of your service complaints here.
                        </p>

                    </div>

                </section>


                <div className="dashboard-cards">

                    <div className="stat-card">

                        <h3>{complaints.length}</h3>

                        <p>Total Complaints</p>

                    </div>


                    <div className="stat-card">

                        <h3>
                            {complaints.filter(
                                (complaint) =>
                                    complaint.status === "IN_PROGRESS" ||
                                    complaint.status === "ASSIGNED"
                            ).length}
                        </h3>

                        <p>In Progress</p>

                    </div>


                    <div className="stat-card">

                        <h3>
                            {complaints.filter(
                                (complaint) =>
                                    complaint.status === "RESOLVED" ||
                                    complaint.status === "CLOSED"
                            ).length}
                        </h3>

                        <p>Resolved</p>

                    </div>

                </div>

                <section className="customer-actions">

                    <h2>What would you like to do?</h2>

                    <div className="customer-action-grid">

                        <button onClick={() => navigate("/file-complaint")}>
                            <FilePlus size={20} />
                            <span>File a complaint</span>
                        </button>

                        <button onClick={() => navigate("/my-complaints")}>
                            <ClipboardList size={20} />
                            <span>My complaints</span>
                        </button>

                        <button onClick={() => navigate("/assignments")}>
                            <UserCheck size={20} />
                            <span>Assignments</span>
                        </button>

                        <button onClick={() => navigate("/notifications")}>
                            <Bell size={20} />
                            <span>Notifications</span>
                        </button>

                    </div>

                </section>


                <section className="recent-section">

                    <h2>
                        Recent Complaints
                    </h2>

                    {loadingComplaints ? (
                        <div className="dashboard-message">
                            Loading your complaints...
                        </div>
                    ) : complaints.length === 0 ? (
                        <div className="empty-state">
                            <h3>No complaints yet</h3>
                            <p>Your submitted complaints will appear here.</p>
                            <button
                                className="secondary-btn"
                                onClick={() => navigate("/file-complaint")}
                            >
                                File your first complaint
                            </button>
                        </div>
                    ) : (
                        <div className="dashboard-complaint-list">
                            {complaints.slice(0, 5).map((complaint) => (
                                <div className="dashboard-complaint" key={complaint.id}>
                                    <div>
                                        <span>Complaint #{complaint.id}</span>
                                        <h3>{complaint.subject}</h3>
                                        <small>
                                            {complaint.createdAt
                                                ? new Date(complaint.createdAt).toLocaleDateString()
                                                : "Recently"}
                                        </small>
                                    </div>
                                    <StatusBadge status={complaint.status} />
                                </div>
                            ))}
                            <button
                                className="view-history-button"
                                onClick={() => navigate("/my-complaints")}
                            >
                                View complete complaint history
                            </button>
                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default Dashboard;