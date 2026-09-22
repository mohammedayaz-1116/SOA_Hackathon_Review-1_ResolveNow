import { useEffect, useState } from "react";
import { ClipboardCheck } from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Loading from "../components/Loading";
import StatusBadge from "../components/StatusBadge";

import api from "../services/api";
import { getUser } from "../utils/auth";

function Assignments() {

    const user = getUser();
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const loadAssignments = async () => {
            try {
                const response = await api.get("/api/assignments");
                const userEmail = user?.email?.toLowerCase();
                const visibleAssignments = userEmail
                    ? response.data.filter(
                          (assignment) =>
                              !assignment.email ||
                              assignment.email.toLowerCase() === userEmail
                      )
                    : response.data;

                setAssignments(visibleAssignments);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadAssignments();
    }, [user?.email]);

    return (
        <div className="app-layout">
            <Navbar onMenuClick={() => setSidebarOpen(true)} />

            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                role={user?.role}
            />

            <main className="main-content">
                <div className="page-header">
                    <div>
                        <span className="eyebrow">SERVICE UPDATES</span>
                        <h1>Assignments</h1>
                        <p>See who is handling your complaints.</p>
                    </div>
                </div>

                {loading ? (
                    <Loading />
                ) : assignments.length === 0 ? (
                    <div className="empty-state">
                        <ClipboardCheck size={42} />
                        <h3>No assignments yet</h3>
                        <p>Assignments will appear here when a complaint is assigned.</p>
                    </div>
                ) : (
                    <div className="assignment-list">
                        {assignments.map((assignment) => (
                            <article className="assignment-card" key={assignment.id}>
                                <div>
                                    <span className="assignment-id">
                                        Complaint #{assignment.complaintId}
                                    </span>
                                    <h2>{assignment.department || "Service desk"}</h2>
                                    <p>Assigned to {assignment.assignedTo || "Department Officer"}</p>
                                </div>
                                <StatusBadge status={assignment.status || "ASSIGNED"} />
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Assignments;
