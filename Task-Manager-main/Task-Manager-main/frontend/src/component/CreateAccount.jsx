import React, { useState } from 'react';
import './CreateAccount.css';
import registerImage from '../assets/Images/sign-up.jpg'; // use same image as login for consistency
import { Link, useNavigate } from 'react-router-dom';
import { registerApi } from '../service/AuthApiService';

const CreateAccount = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {};
    const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

    if (!formData.username || !usernameRegex.test(formData.username)) {
      newErrors.username = 'At least 3 characters, starts with a letter';
      valid = false;
    }
    if (!formData.email || !emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
      valid = false;
    }
    if (!formData.password || !passwordRegex.test(formData.password)) {
      newErrors.password = 'Min 8 chars incl. uppercase, number, special char';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      registerApi(formData)
        .then(() => navigate('/login'))
        .catch(() => alert('Registration failed!'));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <img src={registerImage} alt="Register Visual" />
      </div>
      <div className="auth-right">
        <form className="auth-form shadow" onSubmit={handleSubmit}>
          <h2>Create Your Account</h2>
          <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className={errors.username ? 'is-invalid' : ''}
            />
            {errors.username && <div className="error-msg">{errors.username}</div>}
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'is-invalid' : ''}
            />
            {errors.email && <div className="error-msg">{errors.email}</div>}
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'is-invalid' : ''}
            />
            {errors.password && <div className="error-msg">{errors.password}</div>}
          </div>

          <button type="submit" className="btn-auth">Create Account</button>

          <p className="text-center mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default CreateAccount;
