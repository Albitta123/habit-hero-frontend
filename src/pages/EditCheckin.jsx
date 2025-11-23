import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { getCheckinById, updateCheckin } from "../service/api";
import "./addhabit.css";

const EditCheckin = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // We'll keep habit_id hidden but send it in payload
  const [formData, setFormData] = useState({
    habit_id: null,
    habit_name: "",
    date: "", // editable but forced to today on submit
    note: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  // Helper to get today's date in YYYY-MM-DD format
  const getTodayDate = () => new Date().toISOString().split("T")[0];

  useEffect(() => {
    const fetchCheckin = async () => {
      try {
        setLoading(true);
        const data = await getCheckinById(id);
        setFormData({
          habit_id: data.habit_id || null, // <-- important for update
          habit_name: data.habit_name || "",
          date: data.date || getTodayDate(),
          note: data.note || "",
        });
      } catch (err) {
        setServerError("Failed to load checkin data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCheckin();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validate that date is today
  const validate = () => {
    const today = getTodayDate();
    if (formData.date !== today) {
      setServerError("Date must be today's date.");
      return false;
    }
    setServerError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSaving(true);
    setServerError("");

    try {
      // Send habit_id, date (forced to today), and note
      await updateCheckin(id, {
        habit_id: formData.habit_id,
        date: getTodayDate(),
        note: formData.note,
      });
      navigate("/checkins");
    } catch (err) {
      setServerError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : err.message || "Failed to update checkin. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading checkin data...</p>;

  return (
    <div className="app-root">
      <NavBar />
      <div
        className="add-habit-wrapper"
        style={{ maxWidth: 600, margin: "auto", padding: 20 }}
      >
        <h1>Edit Checkin</h1>
        {serverError && <p className="error-text">{serverError}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Habit Name</label>
            <input
              type="text"
              name="habit_name"
              value={formData.habit_name}
              readOnly
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Date (Today only)</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-control"
              min={getTodayDate()}
              max={getTodayDate()}
            />
          </div>

          <div className="form-group">
            <label>Note</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              className="form-control"
              rows={4}
              placeholder="Add or update your note here"
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 20,
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/checkins")}
              disabled={saving}
              style={{ padding: "10px 20px" }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={saving}
              style={{ padding: "10px 20px" }}
            >
              {saving ? "Saving..." : "Update Checkin"}
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default EditCheckin;
