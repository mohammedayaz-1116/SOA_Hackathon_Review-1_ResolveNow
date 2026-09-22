import { useState } from "react";

import {
    FileText,
    Send,
    CheckCircle2
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getUser } from "../utils/auth";

function FileComplaint() {

    const navigate = useNavigate();
    const user = getUser();

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const [form, setForm] = useState({
        subject: "",
        description: "",
        department: "",
        priority: "MEDIUM"
    });

    const [loading, setLoading] =
        useState(false);

    const [success, setSuccess] =
        useState("");

    const [error, setError] =
        useState("");

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            const response =
                await api.post(
                    "/api/complaints",
                    {
                        customerName: user.name,
                        email: user.email,
                        subject: form.subject,
                        description:
                            form.description,
                        department:
                            form.department,
                        priority:
                            form.priority
                    }
                );

            setSuccess(
                `Complaint #${response.data.id} submitted successfully.`
            );

            setForm({
                subject: "",
                description: "",
                department: "",
                priority: "MEDIUM"
            });

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to submit complaint."
            );

        } finally {

            setLoading(false);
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
                role={user?.role}
            />

            <main className="main-content">

                <div className="page-header">

                    <div>
                        <span className="eyebrow">
                            SERVICE REQUEST
                        </span>

                        <h1>
                            File a Complaint
                        </h1>

                        <p>
                            Tell us about your issue
                            and we'll make sure it
                            reaches the right department.
                        </p>
                    </div>

                </div>

                <div className="form-container">

                    <div className="form-card">

                        <div className="form-card-header">

                            <div className="form-icon">
                                <FileText size={23} />
                            </div>

                            <div>
                                <h2>
                                    Complaint Details
                                </h2>

                                <p>
                                    Provide accurate
                                    information so we
                                    can resolve your
                                    issue faster.
                                </p>
                            </div>

                        </div>

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="success-message">

                                <CheckCircle2
                                    size={20}
                                />

                                {success}

                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            className="modern-form"
                        >

                            <div className="form-group">

                                <label>
                                    Complaint Subject
                                </label>

                                <input
                                    name="subject"
                                    type="text"
                                    placeholder="Briefly describe your issue"
                                    value={form.subject}
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>

                            <div className="form-row">

                                <div className="form-group">

                                    <label>
                                        Department
                                    </label>

                                    <select
                                        name="department"
                                        value={
                                            form.department
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select department
                                        </option>

                                        <option value="Technical">
                                            Technical Support
                                        </option>

                                        <option value="Billing">
                                            Billing & Payments
                                        </option>

                                        <option value="Academic">
                                            Academic
                                        </option>

                                        <option value="General">
                                            General Support
                                        </option>

                                    </select>

                                </div>

                                <div className="form-group">

                                    <label>
                                        Priority
                                    </label>

                                    <select
                                        name="priority"
                                        value={
                                            form.priority
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="LOW">
                                            Low
                                        </option>

                                        <option value="MEDIUM">
                                            Medium
                                        </option>

                                        <option value="HIGH">
                                            High
                                        </option>

                                        <option value="URGENT">
                                            Urgent
                                        </option>

                                    </select>

                                </div>

                            </div>

                            <div className="form-group">

                                <label>
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    rows="7"
                                    placeholder="Explain your issue in detail..."
                                    value={
                                        form.description
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                                <span className="input-hint">
                                    Include any relevant
                                    details that may help
                                    us resolve your issue.
                                </span>

                            </div>

                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            "/dashboard"
                                        )
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    className="primary-button"
                                    disabled={loading}
                                >

                                    <Send size={18} />

                                    {loading
                                        ? "Submitting..."
                                        : "Submit Complaint"}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default FileComplaint;