import { useEffect, useState } from "react";

import {
    Bell,
    CheckCircle2
} from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Loading from "../components/Loading";

import api from "../services/api";
import { getUser } from "../utils/auth";

function Notifications() {

    const user = getUser();
    const userEmail = user?.email?.toLowerCase();

    const [notifications, setNotifications] =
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
                        "/api/notifications"
                    );

                setNotifications(
                    userEmail
                        ? response.data.filter(
                              (notification) =>
                                  notification.email?.toLowerCase() === userEmail
                          )
                        : []
                );

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

        load();

    }, [userEmail]);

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
                            UPDATES
                        </span>

                        <h1>
                            Notifications
                        </h1>

                        <p>
                            Stay updated about your
                            complaint progress.
                        </p>

                    </div>

                </div>

                {loading ? (

                    <Loading />

                ) : notifications.length === 0 ? (

                    <div className="empty-state">

                        <Bell size={42} />

                        <h3>
                            No notifications
                        </h3>

                        <p>
                            You're all caught up.
                        </p>

                    </div>

                ) : (

                    <div className="notification-list">

                        {notifications.map(
                            (notification) => (

                                <div
                                    className="notification-card"
                                    key={
                                        notification.id
                                    }
                                >

                                    <div className="notification-icon">
                                        <CheckCircle2
                                            size={20}
                                        />
                                    </div>

                                    <div>

                                        <h3>
                                            Complaint #
                                            {
                                                notification.complaintId
                                            }
                                        </h3>

                                        <p>
                                            {
                                                notification.message
                                            }
                                        </p>

                                        <small>
                                            {
                                                notification.sentAt
                                                    ? new Date(
                                                          notification.sentAt
                                                      ).toLocaleString()
                                                    : ""
                                            }
                                        </small>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}

            </main>

        </div>
    );
}

export default Notifications;