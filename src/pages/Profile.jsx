import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });

  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <h3>Please log in first.</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = () => {
    updateProfile(form);
    setEditMode(false);
    alert("Profile updated!");
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ width: "25rem" }}>
        <h3 className="text-center mb-4">Your Profile</h3>

        {editMode ? (
          <>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="d-flex justify-content-between">
              <button className="btn btn-success w-50 me-2" onClick={handleSave}>
                Save
              </button>
              <button className="btn btn-secondary w-50" onClick={() => setEditMode(false)}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <div className="d-flex justify-content-between">
              <button className="btn btn-primary w-50 me-2" onClick={() => setEditMode(true)}>
                Edit
              </button>
              <button
                className="btn btn-danger w-50"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
