import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const [loading, setLoading] =
        useState(false);


    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        setError("");
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);


        try {

            const response =
                await api.post(
                    "/api/auth/login",
                    {
                        email: form.email,
                        password: form.password
                    }
                );


            console.log(
                "Login response:",
                response.data
            );


            // Save JWT

            localStorage.setItem(
                "token",
                response.data.token
            );


            // Save user information

            localStorage.setItem(
                "user",
                JSON.stringify(
                    response.data.user
                )
            );


            // Open the dashboard for the user's role.
            navigate(
                response.data.user?.role === "ADMIN"
                    ? "/admin"
                    : "/dashboard"
            );


        } catch (error) {

            console.error(
                "Login error:",
                error
            );


            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Invalid email or password."
                );

            } else {

                setError(
                    "Could not reach the server. Please check that the gateway is running and try again."
                );
            }

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="auth-page">

            <div className="auth-left">

                <div className="brand">

                    <div className="brand-icon">
                        R
                    </div>

                    <h1>
                        ResolveNow
                    </h1>

                    <p>
                        Smart Service Desk
                    </p>

                </div>


                <div className="hero-content">

                    <h2>
                        Welcome
                        <br />
                        back.
                    </h2>

                    <p>
                        Sign in to manage your
                        complaints and track
                        resolutions.
                    </p>

                </div>


                <div className="features">

                    <span>
                        ✓ File complaints
                    </span>

                    <span>
                        ✓ Track status
                    </span>

                    <span>
                        ✓ Get notifications
                    </span>

                </div>

            </div>


            <div className="auth-right">

                <div className="auth-container">

                    <div className="auth-heading">

                        <span>
                            WELCOME BACK
                        </span>

                        <h2>
                            Sign in
                        </h2>

                        <p>
                            Access your ResolveNow
                            account.
                        </p>

                    </div>


                    {error && (

                        <div className="alert error">
                            {error}
                        </div>

                    )}


                    <form
                        onSubmit={handleSubmit}
                    >

                        <label>
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />


                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                        />


                        <button
                            type="submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Signing In..."
                                : "Sign In"
                            }

                        </button>

                    </form>


                    <p className="switch-auth">

                        Don't have an account?

                        {" "}

                        <Link to="/signup">
                            Create Account
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;