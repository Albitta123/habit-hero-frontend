import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import "./addhabit.css";

const EditHabit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const habitId = queryParams.get("id");

  // Habit state fields
  const [name, setName] = useState("");
  const [category, setCategory] = useState(""); // will store category id as string
  const [categories, setCategories] = useState([]); // list of categories [{id, name}, ...]

  const [startDate, setStartDate] = useState("");
  const [targetValue, setTargetValue] = useState("");
  const [status, setStatus] = useState("active");
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState(null);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch categories on mount for dropdown options
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://127.0.0.1:8000/api/categories/", {
          headers: { Authorization: `Token ${token}` },
        });
        setCategories(res.data); // expect array of {id, name}
      } catch (err) {
        console.error("Failed to fetch categories", err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch habit details if editing (habitId present)
  useEffect(() => {
    if (habitId) {
      const fetchHabit = async () => {
        setLoading(true);
        try {
          const token = localStorage.getItem("token");
          const res = await axios.get(`http://127.0.0.1:8000/api/habits/${habitId}/`, {
            headers: { Authorization: `Token ${token}` },
          });
          const habit = res.data;

          setName(habit.name);
          // Set category id as string to match select value type
          setCategory(String(habit.category));
          setStartDate(habit.start_date);
          setTargetValue(habit.target_value);
          setStatus(habit.status);
          setNotes(habit.notes || "");
          setLoading(false);
        } catch (err) {
          console.error("Failed to fetch habit", err);
          setLoading(false);
        }
      };
      fetchHabit();
    }
  }, [habitId]);

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!name.trim() || name.trim().length < 3 || !/^[A-Za-z ]+$/.test(name.trim())) {
      newErrors.name = "Name must be at least 3 letters and alphabets only";
    }
    if (!category) {
      newErrors.category = "Category is required";
    }
    if (!startDate) {
      newErrors.startDate = "Start date is required";
    } else if (new Date(startDate) < new Date(new Date().toISOString().split("T")[0])) {
      newErrors.startDate = "Start date cannot be in the past";
    }
    if (!targetValue.trim()) {
      newErrors.targetValue = "Target value is required";
    }
    if (!status) {
      newErrors.status = "Status is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      let formData;
      let headers;

      if (photo) {
        formData = new FormData();
        formData.append("name", name.trim());
        formData.append("category", category);
        formData.append("start_date", startDate);
        formData.append("target_value", targetValue.trim());
        formData.append("status", status);
        formData.append("notes", notes.trim());
        formData.append("photo", photo);
        headers = { Authorization: `Token ${token}`, "Content-Type": "multipart/form-data" };
      } else {
        headers = { Authorization: `Token ${token}`, "Content-Type": "application/json" };
      }

      if (habitId) {
        if (photo) {
          await axios.put(`http://127.0.0.1:8000/api/habits/${habitId}/`, formData, { headers });
        } else {
          await axios.put(
            `http://127.0.0.1:8000/api/habits/${habitId}/`,
            {
              name: name.trim(),
              category,
              start_date: startDate,
              target_value: targetValue.trim(),
              status,
              notes: notes.trim(),
            },
            { headers }
          );
        }
      } else {
        if (photo) {
          await axios.post(`http://127.0.0.1:8000/api/habits/`, formData, { headers });
        } else {
          await axios.post(
            `http://127.0.0.1:8000/api/habits/`,
            {
              name: name.trim(),
              category,
              start_date: startDate,
              target_value: targetValue.trim(),
              status,
              notes: notes.trim(),
            },
            { headers }
          );
        }
      }
      setLoading(false);
      navigate("/habits");
    } catch (err) {
      console.error("Error saving habit:", err);
      setLoading(false);
      alert("Failed to save habit. Try again.");
    }
  };

  return (
    <div className="app-root">
      <NavBar />
      <div className="add-habit-wrapper">
        <div className="add-habit-card">
          <h1>{habitId ? "Edit Habit" : "Add Habit"}</h1>

          {loading ? (
            <p>Loading...</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">-- Select Category --</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={String(cat.id)}>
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
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                {errors.startDate && <p className="error-text">{errors.startDate}</p>}
              </div>

              <div className="form-group">
                <label>Target Value</label>
                <input
                  type="text"
                  placeholder="e.g., 4 liters"
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                />
                {errors.targetValue && <p className="error-text">{errors.targetValue}</p>}
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                {errors.status && <p className="error-text">{errors.status}</p>}
              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhoto(e.target.files[0])}
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => navigate("/habits")}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Saving..." : habitId ? "Update Habit" : "Add Habit"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EditHabit;
