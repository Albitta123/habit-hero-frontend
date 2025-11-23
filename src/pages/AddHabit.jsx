import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import './addhabit.css'; // keep or customize your CSS

const SuccessPopup = ({ message, onClose }) => (
  <div className="popup-overlay">
    <div className="popup-content">
      <div className="popup-icon">&#10004;</div>
      <p>{message}</p>
      <button onClick={onClose}>OK</button>
    </div>
  </div>
);

const AddHabit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const habitId = queryParams.get('id');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    start_date: '',
    target_value: '',
    status: 'active',
    notes: '',
  });

  const [photo, setPhoto] = useState(null);
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Fetch categories list on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    axios
      .get('http://127.0.0.1:8000/api/categories/', {
        headers: { Authorization: `Token ${token}` },
      })
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => {
        console.error('Failed to fetch categories:', err);
      });
  }, []);

  // Fetch existing habit if editing
  useEffect(() => {
    if (habitId) {
      setLoading(true);
      const token = localStorage.getItem('token');
      axios
        .get(`http://127.0.0.1:8000/api/habits/${habitId}/`, {
          headers: { Authorization: `Token ${token}` },
        })
        .then((res) => {
          setFormData({
            name: res.data.name || '',
            category: res.data.category || '',
            start_date: res.data.start_date || '',
            target_value: res.data.target_value || '',
            status: res.data.status || 'active',
            notes: res.data.notes || '',
          });
          // You can also fetch photo URL here if needed, but file input can't be prefilled
          setLoading(false);
        })
        .catch(() => {
          setServerError('Failed to load habit data.');
          setLoading(false);
        });
    }
  }, [habitId]);

  const validate = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z ]{3,}$/; // alphabets and spaces, min 3 chars
    const todayStr = new Date().toISOString().split('T')[0]; // yyyy-mm-dd

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    } else if (!nameRegex.test(formData.name.trim())) {
      newErrors.name = 'Name must contain only alphabets and be at least 3 letters.';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required.';
    }

    if (!formData.start_date) {
      newErrors.start_date = 'Start date is required.';
    } else if (formData.start_date < todayStr) {
      newErrors.start_date = 'Start date cannot be in the past.';
    }

    if (!formData.target_value.trim()) {
      newErrors.target_value = 'Target value is required.';
    }

    if (!['active', 'inactive'].includes(formData.status)) {
      newErrors.status = 'Invalid status.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError('');
    const token = localStorage.getItem('token');

    const formPayload = new FormData();
    formPayload.append('name', formData.name);
    formPayload.append('category', formData.category);
    formPayload.append('start_date', formData.start_date);
    formPayload.append('target_value', formData.target_value);
    formPayload.append('status', formData.status);
    formPayload.append('notes', formData.notes);
    if (photo) {
      formPayload.append('photo', photo);
    }

    try {
      if (habitId) {
        await axios.put(
          `http://127.0.0.1:8000/api/habits/${habitId}/`,
          formPayload,
          {
            headers: {
              Authorization: `Token ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          }
        );
      } else {
        await axios.post(
          'http://127.0.0.1:8000/api/habits/',
          formPayload,
          {
            headers: {
              Authorization: `Token ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          }
        );
      }
      setShowSuccess(true);
    } catch (err) {
      if (err.response?.status === 400) {
        setServerError('Invalid data or habit already exists.');
      } else if (err.response?.status === 401) {
        setServerError('Unauthorized. Please login again.');
      } else {
        setServerError('Error saving habit. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePopupClose = () => {
    setShowSuccess(false);
    navigate('/habits');
  };

  return (
    <div className="app-root">
      <NavBar />

      <div className="add-habit-wrapper" style={{ maxWidth: 600, margin: 'auto', padding: '20px' }}>
        <div className="add-habit-card">
          <h1>{habitId ? 'Edit Habit' : 'Add Habit'}</h1>

          {loading && !showSuccess ? (
            <p>Loading...</p>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {serverError && <p className="error-text">{serverError}</p>}

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Enter name"
                  style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  disabled={loading}
                  required
                  style={{ width: '100%', padding: '8px', fontSize: '1rem', marginBottom: '5px' }}
                >
                  <option value="">-- Select Category --</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.category && <p className="error-text">{errors.category}</p>}
              </div>

              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  disabled={loading}
                  style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
                />
                {errors.start_date && <p className="error-text">{errors.start_date}</p>}
              </div>

              <div className="form-group">
                <label>Target Value</label>
                <input
                  type="text"
                  name="target_value"
                  value={formData.target_value}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="e.g., 4 liter"
                  style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
                />
                {errors.target_value && <p className="error-text">{errors.target_value}</p>}
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  disabled={loading}
                  style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                {errors.status && <p className="error-text">{errors.status}</p>}
              </div>

              <div className="form-group">
                <label>Photo</label>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  disabled={loading}
                  style={{ marginBottom: '10px' }}
                />
              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Enter any notes"
                  rows={4}
                  style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
              </div>

              <div className="form-actions" style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => navigate('/habits')}
                  disabled={loading}
                  style={{ padding: '10px 20px' }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={loading}
                  style={{ padding: '10px 20px' }}
                >
                  {loading ? (habitId ? 'Saving...' : 'Adding...') : habitId ? 'Save Habit' : 'Add Habit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {showSuccess && (
        <SuccessPopup
          message={`Habit successfully ${habitId ? 'updated' : 'added'}!`}
          onClose={handlePopupClose}
        />
      )}

      <Footer />
    </div>
  );
};

export default AddHabit;
