import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import api from "../services/api";

import StatusBadge from "../components/StatusBadge";

function ManageComplaints() {

    const [complaints, setComplaints] =
        useState([]);

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const [assignment, setAssignment] =
        useState({
            complaintId: "",
            department: "Technical",
            assignedTo: "",
            email: ""
        });

    const [assignmentMessage, setAssignmentMessage] =
        useState("");

    const [assignmentError, setAssignmentError] =
        useState("");

    const loadComplaints = async () => {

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
        }
    };

    useEffect(() => {
        const timer = setTimeout(loadComplaints, 0);

        return () => clearTimeout(timer);
    }, []);

    const updateStatus = async (
        id,
        status
    ) => {

        try {

            await api.put(
                `/api/complaints/${id}/status`,
                {
                    status
                }
            );

            loadComplaints();

        } catch (error) {

            console.error(error);

            alert(
                "Unable to update status."
            );
        }
    };

    const handleAssignmentChange = (event) => {
        setAssignment({
            ...assignment,
            [event.target.name]: event.target.value
        });
        setAssignmentMessage("");
        setAssignmentError("");
    };

    const assignComplaint = async (event) => {
        event.preventDefault();
        setAssignmentMessage("");
        setAssignmentError("");

        try {
            await api.post("/api/assignments", {
                complaintId: Number(assignment.complaintId),
                department: assignment.department,
                assignedTo: assignment.assignedTo,
                email: assignment.email,
                status: "ASSIGNED"
            });

            setAssignmentMessage(
                "Task assigned. The customer has been notified."
            );
            setAssignment({
                complaintId: "",
                department: "Technical",
                assignedTo: "",
                email: ""
            });
        } catch (error) {
            setAssignmentError(
                error.response?.data?.message ||
                "Unable to assign this complaint."
            );
        }
    };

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
                            MANAGEMENT
                        </span>

                        <h1>
                            Manage Complaints
                        </h1>

                        <p>
                            Assign and update
                            customer requests.
                        </p>

                    </div>

                </div>

                <section className="assignment-panel">
                    <div className="section-heading">
                        <div>
                            <h2>Assign to technical team</h2>
                            <p>Send a complaint to the team member who will handle it.</p>
                        </div>
                    </div>

                    <form className="assignment-form" onSubmit={assignComplaint}>
                        <label>
                            Complaint
                            <select
                                name="complaintId"
                                value={assignment.complaintId}
                                onChange={handleAssignmentChange}
                                required
                            >
                                <option value="">Select complaint</option>
                                {complaints.map((complaint) => (
                                    <option key={complaint.id} value={complaint.id}>
                                        #{complaint.id} - {complaint.subject}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Department
                            <select
                                name="department"
                                value={assignment.department}
                                onChange={handleAssignmentChange}
                            >
                                <option>Technical</option>
                                <option>Academic</option>
                                <option>Accounts</option>
                                <option>Administration</option>
                            </select>
                        </label>

                        <label>
                            Team member
                            <input
                                name="assignedTo"
                                value={assignment.assignedTo}
                                onChange={handleAssignmentChange}
                                placeholder="e.g. Technical Support"
                                required
                            />
                        </label>

                        <label>
                            Team email
                            <input
                                name="email"
                                type="email"
                                value={assignment.email}
                                onChange={handleAssignmentChange}
                                placeholder="team@example.com"
                                required
                            />
                        </label>

                        <button className="assign-button" type="submit">
                            Assign task
                        </button>
                    </form>

                    {assignmentMessage && (
                        <p className="assignment-success">{assignmentMessage}</p>
                    )}
                    {assignmentError && (
                        <p className="assignment-error">{assignmentError}</p>
                    )}
                </section>

                <div className="admin-table-wrapper">

                    <table className="data-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Customer</th>
                                <th>Subject</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Update</th>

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

                                            <select
                                                className="status-select"
                                                value={
                                                    complaint.status
                                                }
                                                onChange={(e) =>
                                                    updateStatus(
                                                        complaint.id,
                                                        e.target.value
                                                    )
                                                }
                                            >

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

                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </main>

        </div>
    );
}

export default ManageComplaints;