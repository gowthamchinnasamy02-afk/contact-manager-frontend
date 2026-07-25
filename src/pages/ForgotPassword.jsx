import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "../styles/forgotpassword.css";

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const submit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post('/auth/forgot-password', {
                email,
                newPassword
            });

            setMessage(response.data.message);
            setError('');

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password');
            setMessage('');
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                <div className="auth-left">
                    <h1>Contact Manager</h1>
                    <p>
                        Reset your password and continue managing
                        your contacts securely.
                    </p>
                </div>


                <div className="auth-right">

                    <form className="auth-form" onSubmit={submit}>

                        <h2>Reset Password</h2>

                        <p className="subtitle">
                            Enter your registered email and new password
                        </p>


                        {message && (
                            <div className="success">
                                {message}
                            </div>
                        )}


                        {error && (
                            <div className="error">
                                {error}
                            </div>
                        )}


                        <input
                            type="email"
                            placeholder="Registered Email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            required
                        />


                        <input
                            type="password"
                            placeholder="New Password"
                            value={newPassword}
                            onChange={(e)=>setNewPassword(e.target.value)}
                            required
                        />


                        <button type="submit">
                            Reset Password
                        </button>


                        <p className="auth-link">
                            Remember your password?
                            <Link to="/login">
                                Back to Login
                            </Link>
                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default ForgotPassword;