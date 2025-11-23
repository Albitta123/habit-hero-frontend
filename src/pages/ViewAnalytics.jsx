import React from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const ViewAnalytics = () => {
  const navigate = useNavigate();

  // Dummy data
  const dummyHabitsCount = 5;
  const dummyCheckinsCount = 42;
  const dummyBestDay = "Wednesday";
  const dummySuccessRate = "75%";

  return (
    <div className="app-root" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: 700, margin: '40px auto', padding: 20, background: '#f9f9f9', borderRadius: 8, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#6d176d', marginBottom: 20 }}>View Analytics</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: 12 }}><strong>Number of Habits:</strong> {dummyHabitsCount}</p>
        <p style={{ fontSize: '1.1rem', marginBottom: 12 }}><strong>Number of Check-ins:</strong> {dummyCheckinsCount}</p>
        <p style={{ fontSize: '1.1rem', marginBottom: 12 }}><strong>Best Day:</strong> {dummyBestDay}</p>
        <p style={{ fontSize: '1.1rem', marginBottom: 24 }}><strong>Success Rate:</strong> {dummySuccessRate}</p>

        <button
          onClick={() => navigate('/dashboard')}
          style={{
            backgroundColor: '#6d176d',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: 4,
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'background-color 0.3s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#531254')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#6d176d')}
        >
          Back to Dashboard
        </button>
      </main>
      <Footer />
    </div>
  );
};

export default ViewAnalytics;
