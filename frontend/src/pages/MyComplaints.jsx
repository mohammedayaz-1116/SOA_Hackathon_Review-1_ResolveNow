import { useEffect, useState } from "react";

import {
    Search,
    Filter,
    ClipboardList
} from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ComplaintCard from "../components/ComplaintCard";
import Loading from "../components/Loading";

import api from "../services/api";
import { getUser } from "../utils/auth";

function MyComplaints() {

    const user = getUser();

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const [complaints, setComplaints] =
        useState([]);

    const [filtered, setFiltered] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [status, setStatus] =
        useState("ALL");

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        const load = async () => {

            try {

                const response =
                    await api.get(
                        "/api/complaints"
                    );

                const email = user?.email?.toLowerCase();
                const customerComplaints = email
                    ? response.data.filter(
                          (complaint) =>
                              complaint.email?.toLowerCase() === email
                      )
                    : [];

                setComplaints(customerComplaints);
                setFiltered(customerComplaints);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

        load();

    }, []);

    useEffect(() => {

        let result = [...complaints];

        if (search) {

            result = result.filter(
                (complaint) =>
                    complaint.subject
                        ?.toLowerCase()
                        .includes(
                            search.toLowerCase()
                        ) ||
                    complaint.description
                        ?.toLowerCase()
                        .includes(
                            search.toLowerCase()
                        )
            );
        }

        if (status !== "ALL") {

            result = result.filter(
                (complaint) =>
                    complaint.status === status
            );
        }

        setFiltered(result);

    }, [search, status, complaints]);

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

                <div className="page-header">

                    <div>
                        <span className="eyebrow">
                            REQUEST HISTORY
                        </span>

                        <h1>
                            My Complaints
                        </h1>

                        <p>
                            View and track all your
                            service requests.
                        </p>
                    </div>

                </div>

                <div className="filters-bar">

                    <div className="search-box">

                        <Search size={19} />

                        <input
                            placeholder="Search complaints..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="filter-select">

                        <Filter size={18} />

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(
                                    e.target.value
                                )
                            }
                        >

                            <option value="ALL">
                                All Status
                            </option>

                            <option value="OPEN">
                                Open
                            </option>

                            <option value="ASSIGNED">
                                Assigned
                            </option>

                            <option value="IN_PROGRESS">
                                In Progress
                            </option>

                            <option value="RESOLVED">
                                Resolved
                            </option>

                            <option value="CLOSED">
                                Closed
                            </option>

                        </select>

                    </div>

                </div>

                {loading ? (

                    <Loading />

                ) : filtered.length === 0 ? (

                    <div className="empty-state">

                        <ClipboardList size={42} />

                        <h3>
                            No complaints found
                        </h3>

                        <p>
                            Try changing your search
                            or filter.
                        </p>

                    </div>

                ) : (

                    <div className="complaint-grid">

                        {filtered.map(
                            (complaint) => (

                                <ComplaintCard
                                    key={complaint.id}
                                    complaint={
                                        complaint
                                    }
                                />

                            )
                        )}

                    </div>

                )}

            </main>

        </div>
    );
}

export default MyComplaints;