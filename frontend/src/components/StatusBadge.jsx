function StatusBadge({ status }) {

    const formatted =
        status?.replace("_", " ") || "UNKNOWN";

    return (
        <span
            className={`status-badge ${status?.toLowerCase()}`}
        >
            <span className="status-dot"></span>
            {formatted}
        </span>
    );
}

export default StatusBadge;