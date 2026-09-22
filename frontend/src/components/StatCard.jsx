function StatCard({
    title,
    value,
    icon,
    description,
    type
}) {

    return (
        <div className={`stat-card ${type || ""}`}>

            <div className="stat-content">

                <span className="stat-title">
                    {title}
                </span>

                <strong className="stat-value">
                    {value}
                </strong>

                {description && (
                    <span className="stat-description">
                        {description}
                    </span>
                )}

            </div>

            <div className="stat-icon">
                {icon}
            </div>

        </div>
    );
}

export default StatCard;