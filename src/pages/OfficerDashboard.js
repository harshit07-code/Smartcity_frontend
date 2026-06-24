// // import React, { useState } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";
// // import "../styles/OfficerDashboard.css";

// // function OfficerDashboard() {
// //     const navigate = useNavigate();

// //     const officer = JSON.parse(localStorage.getItem("officer"));

// //     const [complaints, setComplaints] = useState([]);
// //     const BASE_URL = "https://smartcitybackend-production-47ef.up.railway.app";

    

// //     const handleLogout = () => {
// //         localStorage.removeItem("officer");
// //         navigate("/");
// //     };

// //     const fetchComplaints = async (url) => {
// //         try {
// //             const response = await axios.get(url);
// //             setComplaints(response.data);
            
// //         } catch (error) {
// //             console.log(error);
// //         }
// //     };

// //     const handleTotalComplaints = () => {
// //         fetchComplaints(
// //             `https://smartcitybackend-production-47ef.up.railway.app/officer/complaints/${officer.officerId}`
// //         );
// //     };

// //     const handleNewComplaints = () => {
// //         fetchComplaints(
// //             `https://smartcitybackend-production-47ef.up.railway.app/officer/NewComplaints/${officer.officerId}`
// //         );
// //     };

// //     const handleResolvedComplaints = () => {
// //         fetchComplaints(
// //             `https://smartcitybackend-production-47ef.up.railway.app/officer/ResolvedComplaints/${officer.officerId}`
// //         );
// //     };

// //     const handlePendingComplaints = () => {
// //         fetchComplaints(
// //             `https://smartcitybackend-production-47ef.up.railway.app/officer/PendingComplaints/${officer.officerId}`
// //         );
// //     };

// //     return (
// //         <div className="dashboard-container">
// //             <h1 className="title">Officer Dashboard</h1>

// //             <div className="officer-card">
// //                 <h2>Officer Details</h2>
// //                 <p><b>Name:</b> {officer?.name}</p>
// //                 <p><b>Email:</b> {officer?.email}</p>
// //             </div>

// //             <div className="button-group">
// //                 <button onClick={handleTotalComplaints}>All</button>
// //                 <button onClick={handleNewComplaints}>New</button>
// //                 <button onClick={handleResolvedComplaints}>Resolved</button>
// //                 <button onClick={handlePendingComplaints}>Pending</button>
// //                 <button className="logout" onClick={handleLogout}>Logout</button>
// //             </div>

// //             <h2 className="section-title">Complaints</h2>

// //             {complaints.length === 0 ? (
// //                 <p className="empty">No complaints found</p>
// //             ) : (
// //                 <div className="complaints-grid">
// //                     {complaints.map((complaint) => (
// //                         <div className="complaint-card" key={complaint.complaintId}>
// //                             <h3>Complaint #{complaint.complaintId}</h3>

// //                             <p><b>Type:</b> {complaint.type}</p>
// //                             <p><b>Created:</b> {complaint.createdAt}</p>
// //                             <p><b>Department:</b> {complaint.predictedDepartment}</p>
// //                             <p><b>Description:</b> {complaint.summarizedDescription}</p>
// //                             <p><b>Location:</b> {complaint.location}</p>

                           

// //                             {complaint.imageUrl && (
// //                                 <img
// //     src={BASE_URL + complaint.imageUrl}
// //     alt="complaint"
// //     className="complaint-img"
// // />



                            
                            
// //                             )}

// //                             <button
// //                                 className="update-btn"
// //                                 onClick={() =>
// //                                     navigate("/complaint-update", {
// //                                         state: { complaint },
// //                                     })
// //                                 }
// //                             >
// //                                 Update Now
// //                             </button>
// //                         </div>
// //                     ))}
// //                 </div>
// //             )}
// //         </div>
// //     );
// // }

// // export default OfficerDashboard;





// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../styles/OfficerDashboard.css";

// function OfficerDashboard() {
//     const navigate = useNavigate();

//     const officer = JSON.parse(localStorage.getItem("officer"));

//     const [complaints, setComplaints] = useState([]);

//     const BASE_URL = "https://smartcitybackend-production-47ef.up.railway.app";

//     const handleLogout = () => {
//         localStorage.removeItem("officer");
//         navigate("/");
//     };

//     // const fetchComplaints = async (url) => {
//     //     try {
//     //         const response = await axios.get(url);
//     //         setComplaints(response.data);
//     //     } catch (error) {
//     //         console.log(error);
//     //     }
//     // };


//     const fetchComplaints = async (url) => {
//     try {

//         const response = await axios.get(url);

//         console.log("Complaints API Response:");
//         console.log(response.data);

//         setComplaints(response.data);

//     } catch (error) {
//         console.log(error);
//     }
// };
//     const handleTotalComplaints = () => {
//         fetchComplaints(
//             `https://smartcitybackend-production-47ef.up.railway.app/officer/complaints/${officer.officerId}`
//         );
//     };

//     const handleNewComplaints = () => {
//         fetchComplaints(
//             `https://smartcitybackend-production-47ef.up.railway.app/officer/NewComplaints/${officer.officerId}`
//         );
//     };

//     const handleResolvedComplaints = () => {
//         fetchComplaints(
//             `https://smartcitybackend-production-47ef.up.railway.app/officer/ResolvedComplaints/${officer.officerId}`
//         );
//     };

//     const handlePendingComplaints = () => {
//         fetchComplaints(
//             `https://smartcitybackend-production-47ef.up.railway.app/officer/PendingComplaints/${officer.officerId}`
//         );
//     };

//     return (
//         <div className="dashboard-container">
//             <h1 className="title">Officer Dashboard</h1>

//             <div className="officer-card">
//                 <h2>Officer Details</h2>
//                 <p><b>Name:</b> {officer?.name}</p>
//                 <p><b>Email:</b> {officer?.email}</p>
//             </div>

//             <div className="button-group">
//                 <button onClick={handleTotalComplaints}>All</button>
//                 <button onClick={handleNewComplaints}>New</button>
//                 <button onClick={handleResolvedComplaints}>Resolved</button>
//                 <button onClick={handlePendingComplaints}>Pending</button>
//                 <button className="logout" onClick={handleLogout}>Logout</button>
//             </div>

//             <h2 className="section-title">Complaints</h2>

//             {complaints.length === 0 ? (
//                 <p className="empty">No complaints found</p>
//             ) : (
//                 <div className="complaints-grid">
//                     {complaints.map((complaint) => {
//                         console.log("IMAGE URL:", complaint.imageUrl);

//                         return (
//                             <div className="complaint-card" key={complaint.complaintId}>
//                                 <h3>Complaint #{complaint.complaintId}</h3>

//                                 <p><b>Type:</b> {complaint.type}</p>
//                                 <p><b>Created:</b> {complaint.createdAt}</p>
//                                 <p><b>Department:</b> {complaint.predictedDepartment}</p>
//                                 <p><b>Description:</b> {complaint.summarizedDescription}</p>
//                                 <p><b>Location:</b> {complaint.location}</p>

//                                 {/* {complaint.imageUrl && (
                                    
//                                     <img
//                                         src={
//                                             complaint.imageUrl.startsWith("http")
//                                                 ? complaint.imageUrl
//                                                 : `${BASE_URL}${complaint.imageUrl}`
//                                         }
//                                         alt="complaint"
//                                         className="complaint-img"
//                                     />
//                                 )} */}

//                                 {complaint.imageUrl && (() => {

//     const imageSrc =
//         complaint.imageUrl.startsWith("http")
//             ? complaint.imageUrl
//             : `${BASE_URL}${complaint.imageUrl}`;

//     console.log("Complaint ID =", complaint.complaintId);
//     console.log("Image URL from DB =", complaint.imageUrl);
//     console.log("Final Image URL =", imageSrc);

//     return (
//         <img
//             src={imageSrc}
//             alt="complaint"
//             className="complaint-img"
//             onLoad={() =>
//                 console.log(
//                     "Image Loaded Successfully:",
//                     imageSrc
//                 )
//             }
//             onError={(e) =>
//                 console.log(
//                     "Image Load Failed:",
//                     imageSrc,
//                     e
//                 )
//             }
//         />
//     );
// })()}

//                                 <button
//                                     className="update-btn"
//                                     onClick={() =>
//                                         navigate("/complaint-update", {
//                                             state: { complaint },
//                                         })
//                                     }
//                                 >
//                                     Update Now
//                                 </button>
//                             </div>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     );
// }

// export default OfficerDashboard;


import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/OfficerDashboard.css";

function OfficerDashboard() {

    const navigate = useNavigate();

    const officer = JSON.parse(localStorage.getItem("officer"));

    const [complaints, setComplaints] = useState([]);

    const BASE_URL = "https://smartcitybackend-production-47ef.up.railway.app";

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
            `https://smartcitybackend-production-47ef.up.railway.app/officer/complaints/${officer.officerId}`
        );
    };

    const handleNewComplaints = () => {
        fetchComplaints(
            `https://smartcitybackend-production-47ef.up.railway.app/officer/NewComplaints/${officer.officerId}`
        );
    };

    const handleResolvedComplaints = () => {
        fetchComplaints(
            `https://smartcitybackend-production-47ef.up.railway.app/officer/ResolvedComplaints/${officer.officerId}`
        );
    };

    const handlePendingComplaints = () => {
        fetchComplaints(
            `https://smartcitybackend-production-47ef.up.railway.app/officer/PendingComplaints/${officer.officerId}`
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