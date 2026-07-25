import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/register.css";

const Register = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirm: "",
    });

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const submit = async (e) => {
        e.preventDefault();

        if (form.password.length < 6) {
            return setError("Password must be at least 6 characters long");
        }

        if (form.password !== form.confirm) {
            return setError("Passwords do not match");
        }

        try {
            await register(form.name, form.email, form.password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="register-page">
            <div className="register-container">

                <div className="register-left">
                    <h1>Contact Manager</h1>
                    <p>
                        Create your account and manage all your contacts in one secure
                        place.
                    </p>
                </div>

                <div className="register-right">
                    <form className="register-form" onSubmit={submit}>

                        <h2>Create Account</h2>
                        <p className="subtitle">Register to continue</p>

                        {error && <div className="error">{error}</div>}

                        <input
                            type="text"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                            required
                        />

                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={form.confirm}
                            onChange={(e) =>
                                setForm({ ...form, confirm: e.target.value })
                            }
                            required
                        />

                        <button type="submit">Create Account</button>

                        <p className="login-text">
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </p>

                    </form>
                </div>

            </div>
        </div>
    );
};

export default Register;