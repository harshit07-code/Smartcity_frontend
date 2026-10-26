

import React, { useState } from "react";

import { registerUser } from "../services/UserService";
import { useNavigate } from "react-router-dom";
import "../styles/UserRegister.css";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        phoneNo: "",
        password: "",
        address: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await registerUser(user);

            alert("User Registered Successfully 🎉");

            console.log(response.data);

        } catch (error) {

            console.log(error);

            alert("Registration Failed ❌");
        }
    };

    return (

        <div className="register-container">

            <div className="register-card">

                <div className="register-header">

                    <span className="portal-badge">
                        Smart City Complaint Portal
                    </span>

                    <h2>Create Citizen Account</h2>

                    <p>
                        Register to report and track city complaints easily.
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="👤 Full Name"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="📧 Email Address"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phoneNo"
                        placeholder="📱 Phone Number"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="🔒 Password"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="address"
                        placeholder="📍 Address"
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        className="register-btn"
                    >
                        Create Account
                    </button>

                </form>

                <button
                    className="back-btn"
                    onClick={() => navigate("/")}
                >
                    ← Back to Home
                </button>

            </div>

        </div>
    );
}

export default Register;