import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin } from '../service/api';
import './login.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await apiLogin(username, password);
      console.log('Login response:', data);

      if (data.token) {
        localStorage.setItem('token', data.token); // Save token here
        onLogin && onLogin({ username, token: data.token });
        navigate('/dashboard');
      } else if (data.non_field_errors) {
        setError(data.non_field_errors[0]);
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      console.error(err);
      setError('Login failed. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      {/* Pass hideAddHabit to hide the Add Habit link */}
      <Header title="Habit Hero" hideLogo hideAddHabit />

      <div className="login-center">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Login to Habit Hero</h2>

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
            Demo: <strong>admin</strong>
          </div>

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
            Demo: <strong>albitta123</strong>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div
            style={{
              marginTop: '10px',
              fontSize: '13px',
              color: 'red',
              fontWeight: 'bold',
            }}
          >
            Note: If admin logs in, they can access all fields.
          </div>

          <div className="login-forgot">Forgot Password?</div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
