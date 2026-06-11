import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Register() {
    const [form, setForm] = useState({ username: '', password: '', email: '' });
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const validatePassword = (password) => {
        const pattern = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
        return pattern.test(password);
    };

    const handleSendOtp = (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!validatePassword(form.password)) {
            setError('Password must be at least 8 characters and include a number and special character.');
            return;
        }

        axios.post('http://localhost:8086/api/v1/users/register/send-otp', form)
            .then(() => {
                setMessage('OTP sent to your email!');
                setOtpSent(true);
            })
            .catch(err => {
                setError('Failed to send OTP: ' + (err.response?.data?.message || err.message));
            });
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        axios.post('http://localhost:8086/api/v1/users/register/verify-otp', form, {
            params: { otp: otp }
        })
            .then(() => {
                setMessage('Registration successful! Redirecting to login...');
                setTimeout(() => navigate('/login'), 1500);
            })
            .catch(err => {
                setError('OTP verification failed: ' + (err.response?.data?.message || err.message));
            });
    };

    return (
        <div className="d-flex align-items-center justify-content-center" style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #d9b9e9 0%, #c18bd293 100%)',
            padding: '40px'
        }}>
            <div className="card shadow-lg p-5" style={{
                width: '100%',
                maxWidth: '550px',
                borderRadius: '25px',
                background: '#ffffff',
            }}>
                <div className="text-center mb-4">
                    <i
                        className="bi bi-person-plus-fill"
                        style={{
                            fontSize: '2.5rem',
                            color: '#6a1b9a'
                        }}
                    ></i>

                    <h2 className="fw-bold mt-2" style={{ color: '#6a1b9a' }}>Register</h2>
                    <p className="text-muted">Create your Heavenly Books account</p>
                </div>

                {message && <div className="alert alert-success text-center py-2">{message}</div>}
                {error && <div className="alert alert-danger text-center py-2">{error}</div>}

                <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Username</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light"><i className="bi bi-person-fill"></i></span>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter username"
                                value={form.username}
                                onChange={(e) => setForm({ ...form, username: e.target.value })}
                                required
                                disabled={otpSent}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light"><i className="bi bi-envelope-fill"></i></span>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                required
                                disabled={otpSent}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light"><i className="bi bi-lock-fill"></i></span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control"
                                placeholder="Enter password"
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                required
                                disabled={otpSent}
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={otpSent}
                            >
                                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                            </button>
                        </div>
                        {!otpSent && <div className="form-text text-muted">
                            Password must be at least 8 characters, including a number and a special character.
                        </div>}
                    </div>

                    {otpSent && (
                        <div className="mb-3">
                            <label className="form-label fw-semibold" >OTP</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light"><i className="bi bi-shield-lock-fill"></i></span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary w-100 fw-semibold" style={{background : '#6a1b9a'}}>
                        {otpSent ? 'Verify & Register' : 'Send OTP'}
                    </button>
                </form>

                <div className="text-center mt-4">
                    <p className="text-muted">
                        Already have an account?{' '}
                        <Link to="/login" className="text-decoration-none fw-bold text-primary">Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;
