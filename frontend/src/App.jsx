import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import FileComplaint from "./pages/FileComplaint";
import MyComplaints from "./pages/MyComplaints";
import ManageComplaints from "./pages/ManageComplaints";
import Notifications from "./pages/Notifications";
import Assignments from "./pages/Assignments";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                        />
                    }
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route path="/file-complaint" element={<FileComplaint />} />
                <Route path="/my-complaints" element={<MyComplaints />} />
                <Route path="/manage-complaints" element={<ManageComplaints />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/assignments" element={<Assignments />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;