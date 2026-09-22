import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

function Signup() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [loading, setLoading] =
        useState(false);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        setError("");
    };


    // ==========================================
    // SUBMIT SIGNUP
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");


        // Password validation

        if (
            form.password !==
            form.confirmPassword
        ) {

            setError(
                "Passwords do not match."
            );

            return;
        }


        if (form.password.length < 6) {

            setError(
                "Password must contain at least 6 characters."
            );

            return;
        }


        try {

            setLoading(true);


            const response =
                await api.post(
                    "/api/auth/signup",
                    {
                        name: form.name,
                        email: form.email,
                        password: form.password
                    }
                );


            console.log(
                "Signup response:",
                response.data
            );


            setSuccess(
                "Account created successfully!"
            );


            // Go to login after 1.5 seconds

            setTimeout(() => {

                navigate("/login");

            }, 1500);


        } catch (error) {

            console.error(
                "Signup error:",
                error
            );


            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Unable to create account."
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
                        Get your issues
                        <br />
                        resolved faster.
                    </h2>

                    <p>
                        Create an account and keep
                        track of every service request
                        in one place.
                    </p>

                </div>


                <div className="features">

                    <span>
                        ✓ Create complaints easily
                    </span>

                    <span>
                        ✓ Track every update
                    </span>

                    <span>
                        ✓ Stay informed
                    </span>

                </div>

            </div>


            <div className="auth-right">

                <div className="auth-container">

                    <div className="auth-heading">

                        <span>
                            GET STARTED
                        </span>

                        <h2>
                            Create your account
                        </h2>

                        <p>
                            Join ResolveNow and start
                            managing your complaints.
                        </p>

                    </div>


                    {error && (

                        <div className="alert error">
                            {error}
                        </div>

                    )}


                    {success && (

                        <div className="alert success">
                            {success}
                        </div>

                    )}


                    <form
                        onSubmit={handleSubmit}
                    >

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                        />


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
                            placeholder="Create a password"
                            required
                        />


                        <label>
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={
                                form.confirmPassword
                            }
                            onChange={handleChange}
                            placeholder="Confirm your password"
                            required
                        />


                        <button
                            type="submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Creating Account..."
                                : "Create Account"
                            }

                        </button>

                    </form>


                    <p className="switch-auth">

                        Already have an account?

                        {" "}

                        <Link to="/login">
                            Sign In
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Signup;