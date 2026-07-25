import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="login-page">
        <div className="login-container">

            <div className="login-left">
            <h1>Contact Manager</h1>
            <p>
                Organize your contacts securely with a modern and powerful Contact
                Management System.
            </p>
            </div>

            <div className="login-right">
            <form className="login-form" onSubmit={submit}>

                <h2>Welcome Back</h2>
                <p className="subtitle">Login to continue</p>

                {error && <div className="error">{error}</div>}

                <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                />

                <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                />

                <button type="submit">
                Login
                </button>

                <p className="register-text">
                Don't have an account?
                <Link to="/register"> Register</Link>
                </p>

            </form>
            </div>

        </div>
        </div>
    );
};

export default Login;