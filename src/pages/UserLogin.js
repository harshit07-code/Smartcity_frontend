

import React, { useState } from "react";
import axios from "axios";
import api from "../api";

import { useNavigate } from "react-router-dom";
import "../styles/UserLogin.css";

function UserLogin() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

    const response = await api.post("/user/login", user);

      const userId = response.data.userId ?? response.data.id;

      if (!userId) {

        console.warn("Login response does not contain a user id");

      } else {

        const userObj = {
          id: userId,
          name: response.data.name || "",
          email: response.data.email || "",
        };

        const userStr = JSON.stringify(userObj);

        sessionStorage.setItem("user", userStr);
        localStorage.setItem("user", userStr);

        const idStr = String(userId);

        sessionStorage.setItem("userId", idStr);
        localStorage.setItem("userId", idStr);
      }

      alert("Login Successful");

      navigate("/user-dashboard");

    } catch (error) {

      console.log(error);

      alert("Invalid Credentials");
    }
  };

  return (

    <div className="user-login-container">

      <div className="user-login-card">

        <h1>User Login</h1>

        <p className="login-subtitle">
          Secure Citizen Portal Access
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

      </div>

    </div>
  );
}

export default UserLogin;