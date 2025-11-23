import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './landing.css';

const LoginIcon = () => (
  <span className="login-icon" style={{ marginRight: '6px' }}>
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.5 10H15M15 10L12.5 7.5M15 10L12.5 12.5"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="2.5"
        y="4.5"
        width="7"
        height="11"
        rx="2"
        stroke="#fff"
        strokeWidth="2"
      />
    </svg>
  </span>
);

const Landing = ({ onLogin }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [transformStyle, setTransformStyle] = useState({
    transform: 'perspective(600px) rotateX(0) rotateY(0) scale(1)',
    boxShadow: '0 6px 24px rgba(43, 11, 58, 0.10)',
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // X relative to card
    const y = e.clientY - rect.top;  // Y relative to card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max rotation degrees
    const rotateX = ((y - centerY) / centerY) * 10; // vertical tilt
    const rotateY = ((x - centerX) / centerX) * -10; // horizontal tilt (inverted)

    setTransformStyle({
      transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
      boxShadow: `${-rotateY * 2}px ${rotateX * 2}px 30px rgba(109, 23, 109, 0.35)`,
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle({
      transform: 'perspective(600px) rotateX(0) rotateY(0) scale(1)',
      boxShadow: '0 6px 24px rgba(43, 11, 58, 0.10)',
    });
  };

  return (
    <div className="landing-root">
      <header className="landing-header-bar">
        <div className="logo-area">
          <span className="logo">Habit Hero</span>
        </div>
        <nav className="landing-nav">
          <a href="#features">Features</a>
          <a href="#guides">Guides</a>
          <a href="#about">About</a>
          <button
            className="btn-outline"
            onClick={() => {
              onLogin && onLogin();
              navigate('/login');
            }}
          >
            <LoginIcon />
            Login
          </button>
          {/* Sign Up button removed as requested */}
        </nav>
      </header>

      <main className="landing-main">
        <div
          className="landing-card offwhite"
          ref={cardRef}
          style={transformStyle}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <section className="landing-header">
            <h1>Free Habit Tracker App</h1>
            <p className="desc">
              Habit Hero helps you build better routines, track your progress, and
              improve your time management skills and habits.
            </p>
            <button className="btn-purple" style={{ marginTop: '18px' }}>
              Sign Up - If you are a new user !!
            </button>
          </section>

          <section className="landing-activities" id="features">
            <h2>What can you do here?</h2>
            <ul>
              <li>Create habits and track your progress</li>
              <li>View analytics: streaks, success rate, best days</li>
              <li>Get suggestions and motivational quotes</li>
              <li>Gamify your experience with badges and XP</li>
            </ul>
          </section>

          <section className="landing-guides" id="guides">
            <h2>Productivity Guides</h2>
            <div className="guides-grid">
              <div>
                <strong>Time management tips</strong>
                <br />
                List of tips for better time management.
              </div>
              <div>
                <strong>Time management techniques</strong>
                <br />
                19 best techniques for improving productivity.
              </div>
              <div>
                <strong>Timeboxing</strong>
                <br />
                Technique for increasing productivity.
              </div>
              <div>
                <strong>Daily routines and habits</strong>
                <br />
                How highly productive people spend their time.
              </div>
              <div>
                <strong>Student productivity guide</strong>
                <br />
                Tips for students.
              </div>
              <div>
                <strong>Freelance productivity guide</strong>
                <br />
                Tips for freelancers.
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="landing-footer">
        <div className="footer-main">
          <div className="footer-brand">Habit Hero by You</div>
          <div className="footer-links">
            <a href="#">Cookies</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Security</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
        <div className="footer-copy">© {new Date().getFullYear()} Habit Hero. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default Landing;
