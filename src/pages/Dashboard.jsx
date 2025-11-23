import React from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import './dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="app-root">
      <NavBar />

      <div className="dashboard-wrapper" style={{ display: 'flex', minHeight: '100vh' }}>

        {/* Sidebar */}
        <aside className="dashboard-sidebar-3d">
          <div className="sidebar-box-3d sidebar-align">
            <button className="sidebar-btn purple-btn" onClick={() => navigate('/categories/add')}>
              Add Categories
            </button>
            <button className="sidebar-btn purple-btn" onClick={() => navigate('/add-habit')}>
              Add Habits
            </button>
            <button className="sidebar-btn purple-btn" onClick={() => navigate('/add-checkin')}>
              Add Checkins
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="dashboard-main-content" style={{ flex: 1 }}>
          <div className="container header-container" style={{ marginTop: '32px' }}>
            <h1 className="dashboard-title" style={{ fontSize: '2.5rem', fontWeight: 800, color: '#6d176d' }}>
              Habit Hero Dashboard
            </h1>
            <p className="subtitle" style={{ fontSize: '1.25rem', marginBottom: '1.5em' }}>
              Welcome back! Stay consistent and become your best self.
            </p>
          </div>

          <main className="dashboard-main container single-page-fit">
            <section
              className="overview overview-grid"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}
            >

              <div className="card square-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/categories')}>
                <h2>Categories</h2>
                <p>Health · Work · Learning</p>
              </div>

              <div className="card square-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/habits')}>
                <h2>Habits</h2>
                <p>List and manage your habits here.</p>
              </div>

              <div className="card square-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/checkins')}>
                <h2>Checkins</h2>
                <p>View and manage your habit checkins here.</p>
              </div>

              <div
                className="card square-card"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate('/progress-insights')}
              >
                <h2>Progress Insights</h2>
                <p>Your overall improvement appears here.</p>
              </div>

              <div className="card wide square-card" style={{ padding: '20px' }}>
                <h3>View Analytics</h3>
                <p>See success rate, best days, and trends for each habit.</p>
                <button
                  className="btn-secondary"
                  onClick={() => navigate('/view-analytics')}
                  style={{ marginTop: '10px' }}
                >
                  Open Analytics
                </button>
              </div>

            </section>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
