// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";

// function ComplaintUpdates() {
//   const location = useLocation();

//   const complaint = location.state?.complaint;

//   const [updateData, setUpdateData] = useState({
//     status: "",

//     comment: "",

//     updatedAt: new Date().toISOString().slice(0, 19),
//   });

//   const handleChange = (e) => {
//     setUpdateData({
//       ...updateData,

//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const officer = JSON.parse(localStorage.getItem("officer"));

//       const response = await axios.put(
//         `https://smartcitybackend-production-47ef.up.railway.app/updates/${complaint.complaintId}/${officer.officerId}`,

//         {
//           status: updateData.status,

//           comment: updateData.comment,

//           updatedAt: updateData.updatedAt,
//         },
//       );

//       console.log(response.data);

//       alert(response.data);
//     } catch (error) {
//       console.log(error);

//       if (error.response) {
//         console.log(error.response.data);
//         console.log(error.response.status);
//       }
//     }
//   };

//   return (
//     <div
//       style={{
//         padding: "20px",
//       }}
//     >
//       <h1>Complaint Update Page</h1>

//       <hr />

//       <h2>Complaint Details</h2>

//       <p>
//         <b>Complaint Id:</b> {complaint?.complaintId}
//       </p>

//       <p>
//         <b>Type:</b> {complaint?.type}
//       </p>

//       <p>
//         <b>Location:</b> {complaint?.location}
//       </p>

//       <p>
//         <b>Description:</b> {complaint?.originalDescription}
//       </p>

//       <p>
//         <b>User Id:</b> {complaint?.userId}
//       </p>

//       <hr />

//       <h2>Update Complaint</h2>

//       <form onSubmit={handleSubmit}>
//         <label>Status</label>

//         <br />

//         <select name="status" value={updateData.status} onChange={handleChange}>
//           <option value="">Select Status</option>

//           <option value="OPEN">OPEN</option>

//           <option value="IN_PROGRESS">IN_PROGRESS</option>

//           <option value="RESOLVED">RESOLVED</option>
//         </select>

//         <br />
//         <br />

//         <label>Comment</label>

//         <br />

//         <textarea
//           name="comment"
//           value={updateData.comment}
//           onChange={handleChange}
//           rows="5"
//           cols="40"
//           placeholder="Enter Complaint Comment"
//         />

//         <br />
//         <br />

//         <label>Updated At</label>

//         <br />

//         <input type="text" value={updateData.updatedAt} readOnly />

//         <br />
//         <br />

//         <button type="submit">Submit Update</button>
//       </form>
//     </div>
//   );
// }

// export default ComplaintUpdates;


import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/ComplaintUpdates.css";

function ComplaintUpdates() {
    const location = useLocation();
    const navigate = useNavigate();

    const complaint = location.state?.complaint;

    const [updateData, setUpdateData] = useState({
        status: "",
        comment: "",
        updatedAt: new Date().toISOString().slice(0, 19),
    });

    if (!complaint) {
        return (
            <div className="update-container">
                <h2>No complaint selected</h2>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        );
    }

    const handleChange = (e) => {
        setUpdateData({
            ...updateData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const officer = JSON.parse(localStorage.getItem("officer"));

            await axios.put(
                `https://smartcitybackend-production-47ef.up.railway.app/updates/${complaint.complaintId}/${officer.officerId}`,
                {
                    status: updateData.status,
                    comment: updateData.comment,
                    updatedAt: updateData.updatedAt,
                }
            );

            alert("Update submitted successfully 🚀");
            navigate(-1);
        } catch (error) {
            console.log(error);
            alert("Failed to submit update");
        }
    };

    return (
        <div className="update-container">
            <h1>Complaint Update</h1>

            <div className="complaint-box">
                <h2>Complaint Details</h2>
                <p><b>ID:</b> {complaint.complaintId}</p>
                <p><b>Type:</b> {complaint.type}</p>
                <p><b>Location:</b> {complaint.location}</p>
                <p><b>Description:</b> {complaint.originalDescription}</p>
                <p><b>User ID:</b> {complaint.userId}</p>
            </div>

            <form className="update-form" onSubmit={handleSubmit}>
                <label>Status</label>
                <select
                    name="status"
                    value={updateData.status}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                </select>

                <label>Comment</label>
                <textarea
                    name="comment"
                    value={updateData.comment}
                    onChange={handleChange}
                    placeholder="Write update comment..."
                    required
                />

                <label>Updated At</label>
                <input type="text" value={updateData.updatedAt} readOnly />

                <button type="submit">Submit Update</button>
            </form>
        </div>
    );
}

export default ComplaintUpdates;