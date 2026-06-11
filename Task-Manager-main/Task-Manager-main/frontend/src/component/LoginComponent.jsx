import React, { useState } from "react";
import { Container, Row, Col } from 'react-bootstrap';
import { loginApi, saveLoggedUser } from "../service/AuthApiService";
import { useNavigate, Link } from "react-router-dom";
import './LoginComponent.css';
import loginImage from '../assets/Images/device-protected-by-cyber-security.jpg';

const LoginComponent = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [errors, setErrors] = useState({ username: '', password: '' });

    async function handleLoginForm(event) {
        event.preventDefault();
        if (validateForm()) {
            try {
                const response = await loginApi(username, password);
                const result = response.data;

                if (response.status === 200) {
                    sessionStorage.setItem("userid", result.id);
                    sessionStorage.setItem("username", username);
                    sessionStorage.setItem("email", result.email);
                    saveLoggedUser(result.id, username);
                    navigate("/tasks");
                }
            } catch (error) {
                alert("Invalid username or password");
            }
        }
    }

    function validateForm() {
        const newErrors = { username: '', password: '' };
        let valid = true;

        if (!username.trim()) {
            newErrors.username = 'Username is required';
            valid = false;
        }

        if (!password.trim()) {
            newErrors.password = 'Password is required';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    }

    return (
        <div className="login-page">
            <Container fluid className="login-container">
                <Col className="login-image d-none d-lg-flex">
                    <img src={loginImage} alt="Login" />
                </Col>
                <Col className="login-form-wrapper">
                    <form className="login-form shadow-lg" onSubmit={handleLoginForm}>
                        <h2 className="mb-4 text-center">Login</h2>

                        <div className="form-group mb-3">
                            <input
                                type="text"
                                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                        </div>

                        <div className="form-group mb-3">
                            <input
                                type="password"
                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                        </div>

                        <div className="text-end mb-3">
                            <Link to="/forgotPasswordWithOTP" className="forgot-link">Forgot Password?</Link>
                        </div>

                        <button type="submit" className="btn btn-login w-100">Login</button>

                        <Link to="/create-account" className="signup-link text-center">
                            Not registered? Sign up here
                        </Link>
                    </form>
                </Col>
            </Container>
        </div>
    );
};

export default LoginComponent;
