import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import './dashboard.css';

const Checkins = () => {
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchCheckins = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:8000/api/checkins/', {
        headers: { Authorization: `Token ${token}` },
      });
      setCheckins(Array.isArray(res.data) ? res.data : []);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load checkins. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCheckins();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this checkin?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://127.0.0.1:8000/api/checkins/${id}/`, {
        headers: { Authorization: `Token ${token}` },
      });
      fetchCheckins();
    } catch (err) {
      console.error(err);
      alert('Failed to delete checkin. Please try again.');
    }
  };

  return (
    <div className="app-root">
      <NavBar />
      <div style={{ display: 'flex', flexDirection: 'row', minHeight: '100vh' }}>
        <aside className="dashboard-sidebar-3d" style={{ paddingTop: '0', minWidth: '60px' }}>
          <div className="sidebar-box-3d sidebar-align" />
        </aside>
        <div style={{ flex: 1 }}>
          <div className="container" style={{ marginTop: '16px', padding: '0 12px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '12px',
              }}
            >
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#6d176d', margin: 0 }}>
                Checkins
              </h1>
              <div>
                <button
                  className="btn-primary"
                  style={{ marginRight: '8px', minWidth: '130px', padding: '8px 14px', fontSize: '1rem' }}
                  onClick={() => navigate('/dashboard')}
                >
                  Back to Dashboard
                </button>
                <button
                  className="btn-primary"
                  style={{ minWidth: '130px', padding: '8px 14px', fontSize: '1rem' }}
                  onClick={() => navigate('/add-checkin')}
                >
                  + Add Checkin
                </button>
              </div>
            </div>

            {loading ? (
              <div className="loading">Loading checkins...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : (
              <div className="overview" style={{ marginTop: '12px', gap: '12px' }}>
                {checkins.length === 0 ? (
                  <p>No checkins found.</p>
                ) : (
                  checkins.map((c) => (
                    <div
                      key={c.id}
                      className="card"
                      style={{ position: 'relative', padding: '14px 18px', marginBottom: '14px' }}
                    >
                      <h2 style={{ margin: '0 0 6px 0' }}>
                        ID: {c.id} - {c.habit_name}
                      </h2>
                      <p style={{ margin: '4px 0' }}>
                        <strong>Date:</strong> {c.date}
                      </p>
                      <p style={{ margin: '4px 0', color: '#555' }}>
                        <strong>Note:</strong> {c.note || 'No note'}
                      </p>
                      <p style={{ margin: '4px 0' }}>
                        <strong>Created At:</strong> {new Date(c.created_at).toLocaleString()}
                      </p>

                      <div style={{ marginTop: '8px' }}>
                        <button
                          className="btn-secondary"
                          onClick={() => navigate(`/edit-checkin/${c.id}`)}
                          style={{ marginRight: '6px', padding: '6px 10px', fontSize: '0.9rem' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-danger"
                          onClick={() => handleDelete(c.id)}
                          style={{ padding: '6px 10px', fontSize: '0.9rem' }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkins;
