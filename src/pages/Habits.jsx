import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import './dashboard.css';

const Habits = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchHabits = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:8000/api/habits/', {
        headers: { Authorization: `Token ${token}` },
      });
      setHabits(Array.isArray(res.data) ? res.data : []);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load habits. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this habit?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://127.0.0.1:8000/api/habits/${id}/`, {
        headers: { Authorization: `Token ${token}` },
      });
      fetchHabits();
    } catch (err) {
      console.error(err);
      alert('Failed to delete habit. Please try again.');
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
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#6d176d', margin: 0 }}>Habits</h1>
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
                  onClick={() => navigate('/add-habit')}
                >
                  + Add Habit
                </button>
              </div>
            </div>

            {loading ? (
              <div className="loading">Loading habits...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : habits.length === 0 ? (
              <p>No habits found.</p>
            ) : (
              habits.map((habit) => (
                <div
                  key={habit.id}
                  className="card"
                  style={{ position: 'relative', padding: '14px 18px', marginBottom: '14px' }}
                >
                  <h2 style={{ margin: '0 0 6px 0' }}>{habit.name}</h2>
                  <p>
                    <strong>Owner:</strong> {habit.owner}
                  </p>
                  <p>
                    <strong>Category:</strong> {habit.category?.name || 'N/A'} — {habit.category?.description || ''}
                  </p>
                  <p>
                    <strong>Start Date:</strong> {habit.start_date}
                  </p>
                  <p>
                    <strong>Target Value:</strong> {habit.target_value}
                  </p>
                  <p>
                    <strong>Status:</strong> {habit.status}
                  </p>
                  <p>
                    <strong>Notes:</strong> {habit.notes || 'No description'}
                  </p>
                  <p>
                    <strong>Created At:</strong> {habit.created_at}
                  </p>
                  {habit.photo && (
                    <img
                      src={habit.photo}
                      alt={habit.name}
                      style={{ maxWidth: '150px', borderRadius: '6px', marginTop: '8px' }}
                    />
                  )}
                  <div style={{ marginTop: '8px' }}>
                    <button
                      className="btn-secondary"
                      onClick={() => navigate(`/edit-habit?id=${habit.id}`)}
                      style={{ marginRight: '6px', padding: '6px 10px', fontSize: '0.9rem' }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(habit.id)}
                      style={{ padding: '6px 10px', fontSize: '0.9rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Habits;
