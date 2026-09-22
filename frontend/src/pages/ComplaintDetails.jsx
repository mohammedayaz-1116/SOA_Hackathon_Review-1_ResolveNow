import { useEffect, useState } from "react";

import {
    ArrowLeft,
    Calendar,
    Building2,
    Mail,
    User
} from "lucide-react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatusBadge from "../components/StatusBadge";
import Loading from "../components/Loading";
import { getUser } from "../utils/auth";

function ComplaintDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const user = getUser();

    const [complaint, setComplaint] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    useEffect(() => {

        const load = async () => {

            try {

                const response =
                    await api.get(
                        `/api/complaints/${id}`
                    );

                setComplaint(response.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

        load();

    }, [id]);

    if (loading) {
        return <Loading />;
    }

    if (!complaint) {
        return (
            <div className="empty-state">
                Complaint not found.
            </div>
        );
    }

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
                role={user?.role}
            />

            <main className="main-content">

                <button
                    className="back-button"
                    onClick={() =>
                        navigate(-1)
                    }
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className="details-header">

                    <div>

                        <span className="complaint-id">
                            COMPLAINT #{complaint.id}
                        </span>

                        <h1>
                            {complaint.subject}
                        </h1>

                    </div>

                    <StatusBadge
                        status={
                            complaint.status
                        }
                    />

                </div>

                <div className="details-grid">

                    <section className="details-card">

                        <h2>
                            Complaint Information
                        </h2>

                        <div className="detail-row">

                            <User size={19} />

                            <div>
                                <span>
                                    Customer
                                </span>

                                <strong>
                                    {
                                        complaint.customerName
                                    }
                                </strong>
                            </div>

                        </div>

                        <div className="detail-row">

                            <Mail size={19} />

                            <div>
                                <span>
                                    Email
                                </span>

                                <strong>
                                    {complaint.email}
                                </strong>
                            </div>

                        </div>

                        <div className="detail-row">

                            <Building2 size={19} />

                            <div>
                                <span>
                                    Department
                                </span>

                                <strong>
                                    {
                                        complaint.department
                                    }
                                </strong>
                            </div>

                        </div>

                        <div className="detail-row">

                            <Calendar size={19} />

                            <div>
                                <span>
                                    Submitted
                                </span>

                                <strong>
                                    {complaint.createdAt
                                        ? new Date(
                                              complaint.createdAt
                                          ).toLocaleString()
                                        : "-"}
                                </strong>
                            </div>

                        </div>

                    </section>

                    <section className="details-card">

                        <h2>
                            Description
                        </h2>

                        <p className="full-description">
                            {
                                complaint.description
                            }
                        </p>

                    </section>

                </div>

            </main>

        </div>
    );
}

export default ComplaintDetails;