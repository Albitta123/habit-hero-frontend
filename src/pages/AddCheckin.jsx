import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import "./addcheckin.css";

const AddCheckin = () => {
  const navigate = useNavigate();

  const [habits, setHabits] = useState([]);
  const [formData, setFormData] = useState({
    habit: "",
    date: new Date().toISOString().split("T")[0], // default to today yyyy-mm-dd
    value: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch habits for dropdown on mount
  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login"); // redirect if no token
          return;
        }
        const res = await axios.get("http://127.0.0.1:8000/api/habits/", {
          headers: { Authorization: `Token ${token}` },
        });
        setHabits(res.data);
      } catch (err) {
        console.error("Failed to fetch habits:", err);
        setServerError("Failed to load habits. Please login again.");
        if (err.response && err.response.status === 401) {
          navigate("/login");
        }
      }
    };
    fetchHabits();
  }, [navigate]);

  // Validation function with check for past date
  const validate = () => {
    const newErrors = {};
    if (!formData.habit) newErrors.habit = "Please select a habit.";

    if (!formData.date) {
      newErrors.date = "Date is required.";
    } else {
      const todayStr = new Date().toISOString().split("T")[0];
      if (formData.date < todayStr) {
        newErrors.date = "Check-in date cannot be in the past.";
      }
    }

    if (!formData.value.trim()) newErrors.value = "Value is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError("");

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://127.0.0.1:8000/api/checkins/",
        {
          habit: formData.habit,
          date: formData.date,
          value: formData.value.trim(),
          notes: formData.notes.trim(),
        },
        {
          headers: { Authorization: `Token ${token}` },
        }
      );
      navigate("/checkins");
    } catch (err) {
      console.error("Failed to add checkin:", err);
      if (err.response?.data?.detail) setServerError(err.response.data.detail);
      else setServerError("Failed to add check-in. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <NavBar />
      <div className="add-checkin-wrapper" style={{ maxWidth: 600, margin: "auto", padding: "20px" }}>
        <h1>Add Check-in</h1>

        {serverError && <p className="error-text">{serverError}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Habit</label>
            <select
              name="habit"
              value={formData.habit}
              onChange={handleChange}
              disabled={loading}
              style={{ width: "100%", padding: "8px", marginBottom: "5px" }}
            >
              <option value="">-- Select Habit --</option>
              {habits.map((habit) => (
                <option key={habit.id} value={habit.id}>
                  {habit.name}
                </option>
              ))}
            </select>
            {errors.habit && <p className="error-text">{errors.habit}</p>}
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              disabled={loading}
              style={{ width: "100%", padding: "8px", marginBottom: "5px" }}
            />
            {errors.date && <p className="error-text">{errors.date}</p>}
          </div>

          <div className="form-group">
            <label>Value</label>
            <input
              type="text"
              name="value"
              placeholder="Enter value (e.g., 3 hours)"
              value={formData.value}
              onChange={handleChange}
              disabled={loading}
              style={{ width: "100%", padding: "8px", marginBottom: "5px" }}
            />
            {errors.value && <p className="error-text">{errors.value}</p>}
          </div>

          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              disabled={loading}
              rows={4}
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
          </div>

          <div className="form-actions" style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/dashboard")}
              disabled={loading}
              style={{ padding: "10px 20px" }}
            >
              Cancel
            </button>

            <button type="submit" className="btn-primary" disabled={loading} style={{ padding: "10px 20px" }}>
              {loading ? "Saving..." : "Add Check-in"}
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default AddCheckin;
