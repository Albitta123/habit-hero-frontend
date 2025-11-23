import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { getCategories, deleteCategory } from '../service/api';
import './dashboard.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError('Failed to load categories. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;

    try {
      await deleteCategory(id);
      fetchCategories();
    } catch (err) {
      console.error('Error deleting category:', err);
      alert('Failed to delete category. Please try again.');
    }
  };

  return (
    <div className="app-root" style={{ paddingBottom: '0' }}>
      <NavBar />
      <div style={{ display: 'flex', flexDirection: 'row', minHeight: '100vh' }}>
        {/* Sidebar left empty */}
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
                marginBottom: '12px'
              }}
            >
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#6d176d', margin: 0 }}>
                Categories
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
                  onClick={() => navigate('/categories/add')}
                >
                  + Add Category
                </button>
              </div>
            </div>
            
            {loading ? (
              <div className="loading" style={{ padding: '8px 0' }}>Loading categories...</div>
            ) : error ? (
              <div className="error-message" style={{ padding: '8px 0' }}>{error}</div>
            ) : (
              <div className="categories-list">
                {categories.length === 0 ? (
                  <p style={{ margin: '12px 0' }}>No categories found. Create your first category!</p>
                ) : (
                  <div className="overview" style={{ marginTop: '12px', gap: '12px' }}>
                    {categories.map((category) => (
                      <div key={category.id} className="card" style={{ position: 'relative', padding: '14px 18px', marginBottom: '14px' }}>
                        <h2 style={{ margin: '0 0 6px 0' }}>{category.name}</h2>
                        <p style={{ margin: 0, color: '#555' }}>{category.description || 'No description'}</p>
                        
                        <div style={{ marginTop: '8px' }}>
                          <button 
                            className="btn-secondary" 
                            onClick={() => navigate(`/categories/add?id=${category.id}`)} 
                            style={{ marginRight: '6px', padding: '6px 10px', fontSize: '0.9rem' }}
                          >
                            Edit
                          </button>
                          <button 
                            className="btn-danger" 
                            onClick={() => handleDelete(category.id)}
                            style={{ padding: '6px 10px', fontSize: '0.9rem' }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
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

export default Categories;
