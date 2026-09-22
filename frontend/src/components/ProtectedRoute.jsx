import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (role && userString) {

        const user = JSON.parse(userString);

        if (user.role !== role) {
            return <Navigate to="/" replace />;
        }
    }

    return children;
}

export default ProtectedRoute;