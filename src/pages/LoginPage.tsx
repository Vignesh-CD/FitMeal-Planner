import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserCredentials } from '../types/UserCredentials.ts';
import './LoginPage.css';
import LoginLogo from '../Assets/images/LoginLogo.png';
import TitleLogo from '../Assets/images/TitleLogo.png';

const LoginPage: React.FC = () => {
  const [formData, setFormData] = useState<UserCredentials>({
    email: '',
    password: '',
  });

  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    const { email, password } = formData;

    if (!email.trim() || !password.trim()) {
      setError('All fields are required.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Enter a valid email address.');
      return false;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }

    setError('');
    return true;
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('isLoggedIn', 'true');

        setFormData({ email: '', password: '' });
        navigate('/dashboard');
      } else {
        alert(data.error || 'Login failed.');
      }
    } catch (err) {
      console.error('Login error:', err);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="Login-Design">
      <div className="LoginLogo">
        <img src={LoginLogo} alt="LoginLogo" />
      </div>

      <div className="login-container">
        <div className="Login-Title">
          <div className="Title-Logo">
            <img src={TitleLogo} alt="TitleLogo" />
          </div>
          <div className="Form-Title">
            <h2>FitMeal Partner</h2>
          </div>
        </div>

        <h3 className="Form-Login">Login</h3>

        <form onSubmit={handleLogin} className="login-form" autoComplete="off">
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="login-input"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="login-input"
          />

          <button type="submit" className="login-button">Login</button>
        </form>

        {error && <div className="error-message">{error}</div>}

        <p className="login-register-text">
          {"Don't have an account? "}
          <Link to="/register" className="Register-Form">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
