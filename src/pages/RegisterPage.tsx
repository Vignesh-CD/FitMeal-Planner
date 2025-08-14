import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RegisterPage.css';
import RegisterPageLogo1 from '../Assets/images/RegisterPageLogo1.png';
import RegisterPageLogo2 from '../Assets/images/RegisterPageLogo2.png';
import TitleLogo from '../Assets/images/TitleLogo.png';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const validateForm = (): boolean => {
    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      setError('All fields are required.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }

    setError('');
    return true;
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();
      console.log('Registered user:', data);

      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setError('');
      
    } catch (error) {
      console.error('Error:', error);
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="Register-Design">
      <div className="RegisterLogo">
        <img src={RegisterPageLogo1} alt="RegisterPageLogo1" />
      </div>

      <div className="register-container">
        <div className="Register-Title"> 
          <div className="Title-Logo">
            <img src={TitleLogo} alt="TitleLogo" />
          </div>
          <div className="Form-Title">
            <h2>FitMeal Partner</h2>
          </div>
        </div>

        <h3 className="Form-Register">Create an Account</h3> 

        <form onSubmit={handleRegister} className="register-form" autoComplete="new-password">
          <input
            type="text"
            autoComplete="off"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="register-input"
          />
          <input
            type="email"
            autoComplete="new-password"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="register-input"
          />
          <input
            type="password"
            autoComplete="new-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="register-input"
          />
          <input
            type="password"
            autoComplete="new-password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="register-input"
          />
          <button type="submit" className="register-button">Sign Up</button>
        </form>

        {error && <div className="error-message">{error}</div>}

        <p className="login-text">
          Yes, I have an account?{' '}
          <Link to="/" className="Login-Form">Login</Link>
        </p>
      </div>

      <div className="RegisterLogo2">
        <img src={RegisterPageLogo2} alt="RegisterPageLogo2" />
      </div>
    </div>
  );
}

export default RegisterPage;
