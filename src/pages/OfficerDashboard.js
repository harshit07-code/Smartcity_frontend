
import React, { useState } from "react";
import axios from "axios";
import api from "../api";

import { useNavigate } from "react-router-dom";
import "../styles/OfficerDashboard.css";

function OfficerDashboard() {

    const navigate = useNavigate();

    const officer = JSON.parse(localStorage.getItem("officer"));

    const [complaints, setComplaints] = useState([]);

    const BASE_URL = "https://smartcity-vj9d.onrender.com";

    const handleLogout = () => {
        localStorage.removeItem("officer");
        navigate("/");
    };

    const fetchComplaints = async (url) => {
        try {

            const response = await axios.get(url);

            console.log("Complaints API Response:");
            console.log(response.data);

            setComplaints(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    const handleTotalComplaints = () => {
        fetchComplaints(
            `${BASE_URL}/officer/complaints/${officer.officerId}`
        );
    };

    const handleNewComplaints = () => {
        fetchComplaints(
            `${BASE_URL}/officer/NewComplaints/${officer.officerId}`
        );
    };

    const handleResolvedComplaints = () => {
        fetchComplaints(
            `${BASE_URL}/officer/ResolvedComplaints/${officer.officerId}`
        );
    };

    const handlePendingComplaints = () => {
        fetchComplaints(
            `${BASE_URL}/officer/PendingComplaints/${officer.officerId}`
        );
    };

    return (
        <div className="dashboard-container">

            <div className="dashboard-overlay">

                <h1 className="title">
                    🏙️ Smart City Officer Dashboard
                </h1>

                <p className="dashboard-subtitle">
                    Monitor, Review and Resolve Citizen Complaints
                </p>

                <div className="officer-card">

                    <h2>👮 Officer Details</h2>

                    <p>
                        <b>Name :</b> {officer?.name}
                    </p>

                    <p>
                        <b>Email :</b> {officer?.email}
                    </p>

                </div>

                <div className="button-group">

                    <button
                        className="all-btn"
                        onClick={handleTotalComplaints}
                    >
                        📋 All Complaints
                    </button>

                    <button
                        className="new-btn"
                        onClick={handleNewComplaints}
                    >
                        🆕 New
                    </button>

                    <button
                        className="resolved-btn"
                        onClick={handleResolvedComplaints}
                    >
                        ✅ Resolved
                    </button>

                    <button
                        className="pending-btn"
                        onClick={handlePendingComplaints}
                    >
                        ⏳ Pending
                    </button>

                    <button
                        className="logout"
                        onClick={handleLogout}
                    >
                        🚪 Logout
                    </button>

                </div>

                <h2 className="section-title">
                    🚨 Complaint Management Center
                </h2>

                {complaints.length === 0 ? (

                    <p className="empty">
                        No complaints found
                    </p>

                ) : (

                    <div className="complaints-grid">

                        {complaints.map((complaint) => {

                            const imageSrc =
                                complaint.imageUrl.startsWith("http")
                                    ? complaint.imageUrl
                                    : `${BASE_URL}${complaint.imageUrl}`;

                            return (

                                <div
                                    className="complaint-card"
                                    key={complaint.complaintId}
                                >

                                    <h3>
                                        🚨 Complaint #{complaint.complaintId}
                                    </h3>

                                    <p>
                                        <b>Type :</b>
                                        {" "}
                                        {complaint.type}
                                    </p>

                                    <p>
                                        <b>Created :</b>
                                        {" "}
                                        {complaint.createdAt}
                                    </p>

                                    <p>
                                        <b>Department :</b>
                                        {" "}
                                        {complaint.predictedDepartment}
                                    </p>

                                    <p>
                                        <b>Description :</b>
                                        {" "}
                                        {complaint.summarizedDescription}
                                    </p>

                                    <p>
                                        <b>Location :</b>
                                        {" "}
                                        {complaint.location}
                                    </p>

                                    {complaint.imageUrl && (

                                        <img
                                            src={imageSrc}
                                            alt="complaint"
                                            className="complaint-img"
                                        />

                                    )}

                                    <button
                                        className="update-btn"
                                        onClick={() =>
                                            navigate(
                                                "/complaint-update",
                                                {
                                                    state: { complaint }
                                                }
                                            )
                                        }
                                    >
                                        🔧 Update Status
                                    </button>

                                </div>

                            );
                        })}

                    </div>

                )}

            </div>

        </div>
    );
}

export default OfficerDashboard;
