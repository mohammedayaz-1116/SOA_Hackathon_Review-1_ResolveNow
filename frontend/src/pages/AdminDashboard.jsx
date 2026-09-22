import { useEffect, useState } from "react";

import {
    ClipboardList,
    AlertTriangle,
    Clock,
    CheckCircle2,
    Users
} from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import Loading from "../components/Loading";
import StatusBadge from "../components/StatusBadge";

import api from "../services/api";
import { getUser } from "../utils/auth";

function AdminDashboard() {

    const user = getUser();

    const [complaints, setComplaints] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    useEffect(() => {

        const load = async () => {

            try {

                const response =
                    await api.get(
                        "/api/complaints"
                    );

                setComplaints(
                    response.data
                );

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

        load();

    }, []);

    const open =
        complaints.filter(
            (c) => c.status === "OPEN"
        ).length;

    const assigned =
        complaints.filter(
            (c) => c.status === "ASSIGNED"
        ).length;

    const resolved =
        complaints.filter(
            (c) => c.status === "RESOLVED"
        ).length;

    return (
        <div className="app-layout">

            <Navbar
                onMenuClick={() =>
                    setSidebarOpen(true)
                }
            />

            <Sidebar
                isOpen={sidebarOpen}
                onClose={() =>
                    setSidebarOpen(false)
                }
                role="ADMIN"
            />

            <main className="main-content">

                <div className="page-header">

                    <div>

                        <span className="eyebrow">
                            ADMINISTRATION
                        </span>

                        <h1>
                            Service Desk Overview
                        </h1>

                        <p>
                            Monitor and manage
                            customer complaints.
                        </p>

                    </div>

                </div>

                <div className="stats-grid">

                    <StatCard
                        title="Total Complaints"
                        value={complaints.length}
                        icon={<ClipboardList />}
                    />

                    <StatCard
                        title="Open"
                        value={open}
                        icon={<AlertTriangle />}
                        type="warning"
                    />

                    <StatCard
                        title="Assigned"
                        value={assigned}
                        icon={<Clock />}
                        type="info"
                    />

                    <StatCard
                        title="Resolved"
                        value={resolved}
                        icon={<CheckCircle2 />}
                        type="success"
                    />

                </div>

                <section className="content-section">

                    <div className="section-heading">

                        <div>
                            <h2>
                                Recent Complaints
                            </h2>

                            <p>
                                Latest customer
                                service requests.
                            </p>
                        </div>

                    </div>

                    {loading ? (

                        <Loading />

                    ) : (

                        <div className="admin-table-wrapper">

                            <table className="data-table">

                                <thead>

                                    <tr>

                                        <th>ID</th>

                                        <th>Customer</th>

                                        <th>Subject</th>

                                        <th>Department</th>

                                        <th>Status</th>

                                        <th>Date</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {complaints.map(
                                        (complaint) => (

                                            <tr
                                                key={
                                                    complaint.id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        complaint.id
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        complaint.customerName
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        complaint.subject
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        complaint.department
                                                    }
                                                </td>

                                                <td>

                                                    <StatusBadge
                                                        status={
                                                            complaint.status
                                                        }
                                                    />

                                                </td>

                                                <td>
                                                    {complaint.createdAt
                                                        ? new Date(
                                                              complaint.createdAt
                                                          ).toLocaleDateString()
                                                        : "-"}
                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;