

import React, { useState } from "react";
import axios from "axios";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/AdminLogin.css";

function AdminLogin() {

    const navigate = useNavigate();

    const [admin, setAdmin] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setAdmin({
            ...admin,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

           const response = await axios.post(
    "https://smartcity-vj9d.onrender.com/admin/login",
    admin
);

            localStorage.setItem(
                "admin",
                JSON.stringify(response.data)
            );

            alert("Login Successful");

            navigate("/admin-dashboard");

        } catch (error) {

            console.log(error);
            alert("Invalid Credentials");

        }
    };

    return (

        <div className="admin-login-container">

            <div className="admin-login-card">

                <div className="admin-header">

                    <div className="admin-icon">
                        🛡️
                    </div>

                    <h1>Admin Portal</h1>

                    <p>
                        Government Administration Access
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Admin Email"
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

                    <button
                        type="submit"
                        className="login-btn"
                    >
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

export default AdminLogin;