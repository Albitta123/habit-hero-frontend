import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('token'); // Clear auth token or any session storage
    // You can clear other user data here as needed
    navigate('/login'); // Redirect to login page
  };

  return (
    <nav
      className="hh-navbar"
      style={{
        background: '#6d176d',
        color: '#fff',
        boxShadow: '0 2px 8px rgba(43,11,58,0.10)',
        minHeight: '64px',
      }}
    >
      <div
        className="container nav-inner"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 0',
        }}
      >
        {/* Brand is now plain text, not a Link */}
        <span
          className="brand"
          style={{
            fontWeight: 900,
            fontSize: '2.2rem',
            letterSpacing: '2px',
          }}
        >
          Habit Hero
        </span>

        <ul
          className="nav-links"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            gap: '18px',
            alignItems: 'center',
          }}
        >
          <li>
            <Link
              to="/dashboard"
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: '6px',
                transition: 'background 0.2s',
              }}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/habits"
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: '6px',
                transition: 'background 0.2s',
              }}
            >
              Habits
            </Link>
          </li>
          <li>
            <Link
              to="/categories"
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: '6px',
                transition: 'background 0.2s',
              }}
            >
              Categories
            </Link>
          </li>
          <li>
            <Link
              to="/checkins"
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: '6px',
                transition: 'background 0.2s',
              }}
            >
              Checkins
            </Link>
          </li>

          {/* Logout button */}
          <li>
            <button
              onClick={handleLogout}
              style={{
                background: '#6d176d',
                color: '#fff',
                border: '1.5px solid #fff',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600,
                padding: '6px 12px',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.color = '#6d176d';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = '#6d176d';
                e.currentTarget.style.color = '#fff';
              }}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
