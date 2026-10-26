

import React, { useState } from "react";
import axios from "axios";
import api from "../api";

import { useNavigate } from "react-router-dom";
import "../styles/CreateAdmin.css";

function CreateAdmin() {

    const navigate = useNavigate();

    const [admin, setAdmin] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setAdmin({
            ...admin,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {

           const response = await api.post("/admin/create", admin);

            console.log(response.data);

            alert("Admin created successfully 🚀");

            setAdmin({
                name: "",
                email: "",
                password: ""
            });

            navigate("/admin-dashboard");

        } catch (error) {

            console.log(error);

            alert("Error creating admin ❌");

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="admin-container">

            <div className="admin-card">

                <button
                    className="back-btn"
                    onClick={() => navigate("/admin-dashboard")}
                >
                    ← Back
                </button>

                <div className="admin-header">

                    <h1>👑 Create Admin</h1>

                    <p>
                        Create a new administrator for the Smart City Complaint System
                    </p>

                </div>

                <div className="admin-info">

                    <div>🔒 Secure Access</div>

                    <div>🏙️ Smart City Management</div>

                    <div>⚙️ System Administration</div>

                </div>

                <form
                    className="admin-form"
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Admin Name"
                        value={admin.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Admin Email"
                        value={admin.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={admin.password}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Admin"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateAdmin;