

import React, { useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/UserDashboard.css";

function UserDashboard() {

  const navigate = useNavigate();

  const storedUser = useMemo(() => {
    try {

      const fromLocal = localStorage.getItem("user");

      if (fromLocal) return JSON.parse(fromLocal);

      const fromSession = sessionStorage.getItem("user");

      if (fromSession) return JSON.parse(fromSession);

    } catch (e) {

      console.warn("Failed to parse stored user data:", e);
    }

    return null;

  }, []);

  useEffect(() => {

    if (!storedUser) {

      navigate("/");
    }

  }, [storedUser, navigate]);

  const handleLogout = () => {

    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    localStorage.removeItem("userId");
    sessionStorage.removeItem("userId");

    navigate("/");
  };

  const { name = "", email = "" } = storedUser || {};

  return (

    <div className="user-dashboard">

      <div className="dashboard-overlay">

        <div className="dashboard-header">

          <h1>🏙️ Smart City Citizen Dashboard</h1>

          <p>
            Register, Track and Manage Your Complaints Easily
          </p>

        </div>

        <div className="user-card">

          <h2>👤 Citizen Details</h2>

          <p>
            <b>Name :</b> {name}
          </p>

          <p>
            <b>Email :</b> {email}
          </p>

        </div>

        <div className="functions-card">

          <h2>📋 Available Services</h2>

          <ul>

            <li>📝 Register Complaint</li>

            <li>📄 View My Complaints</li>

            <li>📍 Track Complaint Status</li>

            <li>👮 View Officers</li>

            <li>🏢 View Departments</li>

            <li>📞 Officer Contact Details</li>

            <li>⭐ Give Feedback</li>

          </ul>

        </div>

        <div className="dashboard-buttons">

          <button
            className="complaint-btn"
            onClick={() => navigate("/register-complaint")}
          >
            📝 Register Complaint
          </button>

          <button
            className="view-btn"
            onClick={() => navigate("/user-complaints")}
          >
            📄 View My Complaints
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default UserDashboard;