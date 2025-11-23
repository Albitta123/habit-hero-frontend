import React from 'react';
import { Link } from 'react-router-dom';
import './header.css';

const Header = ({ title, hideAddHabit }) => (
  <header className="main-header">
    <div className="header-content">

      {/* Title */}
      <h1 className="header-title">{title || 'Habit Hero'}</h1>

      {/* Navigation links */}
      <nav className="header-nav">
        <Link to="/" className="back-btn">&#8592; Back to Home</Link>

        {/* Conditionally render Add Habit link */}
        {!hideAddHabit && (
          <Link to="/add-habit" className="add-habit-btn">+ Add Habit</Link>
        )}
      </nav>

    </div>
  </header>
);

export default Header;
