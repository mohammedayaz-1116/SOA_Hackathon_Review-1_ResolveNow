import {
    ArrowRight,
    CalendarDays
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ComplaintCard({ complaint }) {

    const navigate = useNavigate();

    return (
        <div className="complaint-card">

            <div className="complaint-card-top">

                <div>

                    <span className="complaint-id">
                        #{complaint.id}
                    </span>

                    <h3>
                        {complaint.subject}
                    </h3>

                </div>

                <StatusBadge
                    status={complaint.status}
                />

            </div>

            <p className="complaint-description">
                {complaint.description}
            </p>

            <div className="complaint-meta">

                <span>
                    <CalendarDays size={15} />
                    {complaint.createdAt
                        ? new Date(
                              complaint.createdAt
                          ).toLocaleDateString()
                        : "Recently"}
                </span>

                <span>
                    Department:
                    <strong>
                        {complaint.department}
                    </strong>
                </span>

            </div>

            <button
                className="view-link"
                onClick={() =>
                    navigate(
                        `/complaints/${complaint.id}`
                    )
                }
            >
                View Details
                <ArrowRight size={16} />
            </button>

        </div>
    );
}

export default ComplaintCard;