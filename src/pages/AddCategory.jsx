import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import "./addcategory.css";

const SuccessPopup = ({ message, onClose }) => (
  <div className="popup-overlay">
    <div className="popup-content">
      <div className="popup-icon">&#10004;</div> {/* green checkmark */}
      <p>{message}</p>
      <button onClick={onClose}>OK</button>
    </div>
  </div>
);

const AddCategory = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get categoryId from URL query params (?id=123)
  const queryParams = new URLSearchParams(location.search);
  const categoryId = queryParams.get("id");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [nameError, setNameError] = useState("");
  const [descError, setDescError] = useState("");
  const [serverError, setServerError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch existing category data if editing
  useEffect(() => {
    if (categoryId) {
      setLoading(true);
      const token = localStorage.getItem("token");

      axios
        .get(`http://127.0.0.1:8000/api/categories/${categoryId}/`, {
          headers: { Authorization: `Token ${token}` },
        })
        .then((res) => {
          setName(res.data.name);
          setDescription(res.data.description);
          setLoading(false);
        })
        .catch(() => {
          setServerError("Failed to load category data.");
          setLoading(false);
        });
    }
  }, [categoryId]);

  const validate = () => {
    let valid = true;
    setNameError("");
    setDescError("");
    setServerError("");

    if (!name.trim()) {
      setNameError("Category name is required.");
      valid = false;
    } else if (!/^[A-Za-z ]+$/.test(name.trim())) {
      setNameError("Category name must contain only alphabets.");
      valid = false;
    }

    if (!description.trim()) {
      setDescError("Description is required.");
      valid = false;
    } else if (description.trim().length < 5) {
      setDescError("Description should be at least 5 characters long.");
      valid = false;
    }

    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError("");

    try {
      const token = localStorage.getItem("token");

      if (categoryId) {
        // Update existing category - PUT
        await axios.put(
          `http://127.0.0.1:8000/api/categories/${categoryId}/`,
          { name: name.trim(), description: description.trim() },
          { headers: { Authorization: `Token ${token}` } }
        );
      } else {
        // Add new category - POST
        await axios.post(
          "http://127.0.0.1:8000/api/categories/",
          { name: name.trim(), description: description.trim() },
          { headers: { Authorization: `Token ${token}` } }
        );
      }

      setShowSuccess(true); // Show success popup
    } catch (err) {
      if (err.response?.status === 400) {
        setServerError("Category already exists or invalid data.");
      } else if (err.response?.status === 401) {
        setServerError("Unauthorized – Please login again.");
      } else {
        setServerError("Error saving category. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePopupClose = () => {
    setShowSuccess(false);
    navigate("/categories"); // Redirect after OK
  };

  return (
    <div className="app-root">
      <NavBar />

      <div className="add-category-wrapper">
        <div className="add-category-card">
          {/* Back to Dashboard button */}
          <button
            className="btn-secondary"
            style={{ marginBottom: "20px" }}
            onClick={() => navigate("/dashboard")}
          >
            &larr; Back to Dashboard
          </button>

          <h1>{categoryId ? "Edit Category" : "Add Category"}</h1>

          {loading && !showSuccess ? (
            <p>Loading...</p>
          ) : (
            <form onSubmit={handleSubmit}>
              {serverError && <p className="error-text">{serverError}</p>}

              <div className="form-group">
                <label>Category Name</label>
                <input
                  type="text"
                  placeholder="Enter category name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                />
                {nameError && <p className="error-text">{nameError}</p>}
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Enter category description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={loading}
                ></textarea>
                {descError && <p className="error-text">{descError}</p>}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => navigate("/categories")}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Saving..." : "Save Category"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {showSuccess && (
        <SuccessPopup
          message={`Category successfully ${categoryId ? "updated" : "added"}!`}
          onClose={handlePopupClose}
        />
      )}

      <Footer />
    </div>
  );
};

export default AddCategory;
