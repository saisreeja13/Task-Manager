import React, { useState } from 'react';
import axios from 'axios';

function ForgotPasswordWithOTP() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const sendOtp = () => {
        axios.post('http://localhost:8086/api/v1/users/forgot/send-otp', { email })
            .then(() => {
                setMessage('OTP sent to your email');
                setError('');
                setStep(2);
            })
            .catch(() => {
                setError('Email not registered');
                setMessage('');
            });
    };

    const resetPassword = () => {
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        axios.post('http://localhost:8086/api/v1/users/forgot/reset-password', {
            email,
            otp,
            newPassword
        })
            .then(() => {
                setMessage('Password reset successfully!');
                setError('');
                setStep(3);
            })
            .catch(() => {
                setError('Invalid OTP or expired');
            });
    };

    return (
        <div
            className="d-flex align-items-center justify-content-center"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #d9b9e9 0%, #c18bd293 100%)',
                padding: '40px'
            }}
        >
            <div
                className="card shadow-lg p-5"
                style={{ width: '100%', maxWidth: '550px', borderRadius: '25px', background: '#ffffff' }}
            >
                <div className="text-center mb-4">
                    <i
                        className="bi bi-shield-lock-fill"
                        style={{ fontSize: '2.5rem', color: '#6a1b9a' }}
                    ></i>

                    <h3 className="fw-bold mt-2" style={{color: '#6a1b9a'}}>Forgot Password</h3>
                    <p className="text-muted">Securely reset your Heavenly Books password</p>
                </div>

                {message && (
                    <div className="alert alert-success text-center py-2">
                        <i className="bi bi-check-circle me-2"></i>{message}
                    </div>
                )}
                {error && (
                    <div className="alert alert-danger text-center py-2">
                        <i className="bi bi-exclamation-triangle me-2"></i>{error}
                    </div>
                )}

                {step === 1 && (
                    <>
                        <label className="form-label fw-semibold">Email</label>
                        <input
                            type="email"
                            className="form-control mb-3"
                            placeholder="Enter your registered email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button onClick={sendOtp} className="btn btn-primary w-100 fw-semibold" style={{ background: '#6a1b9a' }}>Send OTP</button>
                    </>
                )}

                {step === 2 && (
                    <>
                        <label className="form-label fw-semibold">OTP</label>
                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                        />

                        <label className="form-label fw-semibold">New Password</label>
                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />

                        <label className="form-label fw-semibold">Confirm Password</label>
                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />

                        <button onClick={resetPassword} className="btn btn-success w-100 fw-semibold" style={{ background: '#6a1b9a' }}>Reset Password</button>
                    </>
                )}

                {step === 3 && (
                    <div className="text-center mt-3">
                        <i className="bi bi-check-circle-fill text-success display-5 mb-2"></i>
                        <p className="fw-bold text-success">Password reset successfully!</p>
                        <p className="text-muted">
                            You can now <a href="/login" className="text-decoration-none fw-bold text-primary" style={{ background: '#6a1b9a' }}>log in</a> with your new password.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ForgotPasswordWithOTP;
