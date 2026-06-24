// // src/components/UserComplaints.jsx   (or wherever the file lives)

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function UserComplaints() {
//   const navigate = useNavigate();

//   const [officerDetails, setOfficerDetails] = useState({});
//   const [complaintDetails, setComplaintDetails] = useState({});
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // -----------------------------------------------------------------
//   // 1️⃣ Read the stored user object – it contains `id`
//   // -----------------------------------------------------------------
//   const storedUser = JSON.parse(localStorage.getItem("user"));
//   const userId = storedUser?.id; // <-- correct field

//   // -----------------------------------------------------------------
//   // 2️⃣ Fetch complaints for that user (once)
//   // -----------------------------------------------------------------
//   useEffect(() => {
//     if (!userId) {
//       alert("User not logged in – cannot load complaints");
//       navigate("/"); // back to login
//       return;
//     }

//     const fetchComplaints = async () => {
//       try {
//         // NOTE the endpoint matches the controller: /user/complaint/complaints/user/{userId}
//         const response = await axios.get(
//           `https://smartcitybackend-production-47ef.up.railway.app/user/complaints/user/${userId}`
//         );
//         console.log("📦 Complaints data:", response.data);
//         setComplaints(response.data);
//       } catch (error) {
//         console.error("❌ Failed to fetch complaints:", error);
//         alert("Could not load complaints.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchComplaints();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [userId]);

//   // -----------------------------------------------------------------
//   // 3️⃣ Officer details helper (unchanged)
//   // -----------------------------------------------------------------
//   const handleOfficerDetails = async (officerId, complaintId) => {
//     if (!officerId || isNaN(Number(officerId))) {
//       console.warn(
//         `⚠️ Invalid officerId (${officerId}) – request aborted for complaint ${complaintId}`
//       );
//       return;
//     }
//     try {
//       const response = await axios.get(
//         `https://smartcitybackend-production-47ef.up.railway.app/officer/officerDetails/${officerId}`
//       );
//       setOfficerDetails(prev => ({
//         ...prev,
//         [complaintId]: response.data,
//       }));
//     } catch (error) {
//       console.error("❌ Officer request failed:", error);
//     }
//   };

//   // -----------------------------------------------------------------
//   // 4️⃣ Complaint‑more‑details helper (unchanged)
//   // -----------------------------------------------------------------
//   const handleComplaintDetails = async complaintId => {
//     try {
//       const response = await axios.get(
//         `https://smartcitybackend-production-47ef.up.railway.app/complaint/details/${complaintId}`
//       );
//       setComplaintDetails(prev => ({
//         ...prev,
//         [complaintId]: response.data.body,
//       }));
//     } catch (error) {
//       console.error("❌ Complaint details request failed:", error);
//     }
//   };

//   // -----------------------------------------------------------------
//   // 5️⃣ Rendering
//   // -----------------------------------------------------------------
//   if (loading) return <p>Loading complaints…</p>;

//   return (
//     <div>
//       <h1>My Complaints</h1>
//       <h2>Total Complaints: {complaints.length}</h2>

//       {complaints.map(complaint => (
//         <div
//           key={complaint.complaintId}
//           style={{
//             border: "1px solid black",
//             margin: "10px",
//             padding: "10px",
//             borderRadius: "10px",
//           }}
//         >
//           <h3>Type: {complaint.type}</h3>
//           <p>
//             <b>Created At:</b> {complaint.createdAt}
//           </p>
//           <p>
//             <b>Description:</b> {complaint.originalDescription}
//           </p>
//           <p>
//             <b>Location:</b> {complaint.location}
//           </p>

//           {/* -------------------------------------------------
//                Officer Details button – uses `complaint.officerId`
//                ------------------------------------------------- */}
//           <button
//             onClick={() =>
//               handleOfficerDetails(complaint.officerId, complaint.complaintId)
//             }
//           >
//             Officer Details
//           </button>

//           <button
//             onClick={() => handleComplaintDetails(complaint.complaintId)}
//           >
//             See More Details
//           </button>

//           {/* -------------------------------------------------
//                Complaint Details (if fetched)
//                ------------------------------------------------- */}
//           {complaintDetails[complaint.complaintId] && (
//             <div
//               style={{
//                 marginTop: "15px",
//                 padding: "10px",
//                 backgroundColor: "#f0f0f0",
//                 borderRadius: "10px",
//               }}
//             >
//               <h4>Complaint Details</h4>
//               <p>
//                 <b>Status:</b>{" "}
//                 {complaintDetails[complaint.complaintId].status}
//               </p>
//               <p>
//                 <b>Comment:</b>{" "}
//                 {complaintDetails[complaint.complaintId].comment}
//               </p>
//               <p>
//                 <b>Updated At:</b>{" "}
//                 {complaintDetails[complaint.complaintId].updatedAt}
//               </p>
//               <p>
//                 <b>Department Name:</b>{" "}
//                 {complaintDetails[complaint.complaintId].departmentName}
//               </p>
//             </div>
//           )}

//           {/* -------------------------------------------------
//                Officer Details (if fetched)
//                ------------------------------------------------- */}
//           {officerDetails[complaint.complaintId] && (
//             <div
//               style={{
//                 marginTop: "15px",
//                 padding: "10px",
//                 backgroundColor: "#dff6ff",
//                 borderRadius: "10px",
//               }}
//             >
//               <h4>Officer Details</h4>
//               <p>
//                 <b>Name:</b>{" "}
//                 {officerDetails[complaint.complaintId].officerName}
//               </p>
//               <p>
//                 <b>Email:</b>{" "}
//                 {officerDetails[complaint.complaintId].email}
//               </p>
//               <p>
//                 <b>Phone No:</b>{" "}
//                 {officerDetails[complaint.complaintId].phoneNo}
//               </p>
//             </div>
//           )}
//         </div>
//       ))}

//       <button onClick={() => navigate("/user-dashboard")}>
//         Back to Dashboard
//       </button>
//     </div>
//   );
// }

// export default UserComplaints;


import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/UserComplaints.css";

function UserComplaints() {

  const navigate = useNavigate();

  const [officerDetails, setOfficerDetails] = useState({});
  const [complaintDetails, setComplaintDetails] = useState({});
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser?.id;

  useEffect(() => {

    if (!userId) {

      alert("User not logged in – cannot load complaints");

      navigate("/");

      return;
    }

    const fetchComplaints = async () => {

      try {

        const response = await axios.get(
          `https://smartcitybackend-production-47ef.up.railway.app/user/complaints/user/${userId}`
        );

        setComplaints(response.data);

      } catch (error) {

        console.error(error);

        alert("Could not load complaints.");

      } finally {

        setLoading(false);
      }
    };

    fetchComplaints();

  }, [userId, navigate]);

  const handleOfficerDetails = async (officerId, complaintId) => {
      console.log("Officer ID =", officerId);
    console.log("Complaint ID =", complaintId);

    if (!officerId || isNaN(Number(officerId))) {
      return;
    }

    try {

      const response = await axios.get(
        `https://smartcitybackend-production-47ef.up.railway.app/officer/officerDetails/${officerId}`
      );

      setOfficerDetails(prev => ({

        ...prev,

        [complaintId]: response.data,

      }));

    } catch (error) {

      console.error(error);
    }
  };

  const handleComplaintDetails = async (complaintId) => {

    try {

      const response = await axios.get(
        `https://smartcitybackend-production-47ef.up.railway.app/complaint/details/${complaintId}`
      );

      setComplaintDetails(prev => ({

        ...prev,

        [complaintId]: response.data.body,

      }));

    } catch (error) {

      console.error(error);
    }
  };

  if (loading) {

    return (
      <div className="loading-container">
        <h2>Loading Complaints...</h2>
      </div>
    );
  }

  return (

    <div className="complaints-page">

      <div className="complaints-header">

       <h1>🏙️ My Smart City Complaints</h1>

        <h2>Total Complaints: {complaints.length}</h2>

      </div>

      <div className="complaints-grid">

        {complaints.map((complaint) => (


          
          <div
            key={complaint.complaintId}
            className="complaint-card"
          >
            

            <h3>
🚨 {complaint.type} Priority Complaint
</h3>

            <p>
              <b>Created At:</b> {complaint.createdAt}
            </p>

            <p>
              <b>Description:</b>
              {" "}
              {complaint.originalDescription}
            </p>

            <p>
              <b>Location:</b>
              {" "}
              {complaint.location}
            </p>

            <div className="button-section">

              <button
                className="officer-btn"
                onClick={() =>
                  handleOfficerDetails(
                    complaint.officerId,
                    complaint.complaintId
                  )
                }
              >
                Officer Details
              </button>

              <button
                className="details-btn"
                onClick={() =>
                  handleComplaintDetails(
                    complaint.complaintId
                  )
                }
              >
                See More Details
              </button>

            </div>

            {complaintDetails[complaint.complaintId] && (

              <div className="details-box">

                <h4>📋 Complaint Details</h4>

                <p>
                  <b>Status:</b>
                  {" "}
                  {complaintDetails[complaint.complaintId].status}
                </p>

                <p>
                  <b>Comment:</b>
                  {" "}
                  {complaintDetails[complaint.complaintId].comment}
                </p>

                <p>
                  <b>Updated At:</b>
                  {" "}
                  {complaintDetails[complaint.complaintId].updatedAt}
                </p>

                <p>
                  <b>Department:</b>
                  {" "}
                  {complaintDetails[complaint.complaintId].departmentName}
                </p>

              </div>
            )}

            {officerDetails[complaint.complaintId] && (

              <div className="officer-box">

                <h4>👮 Assigned Officer</h4>

                <p>
                  <b>Name:</b>
                  {" "}
               
                  {officerDetails[complaint.complaintId].name}
                </p>

                <p>
                  <b>Email:</b>
                  {" "}
                  {officerDetails[complaint.complaintId].email}
                </p>

                <p>
                  <b>Phone:</b>
                  {" "}
                  {officerDetails[complaint.complaintId].phoneNo}
                </p>

              </div>
            )}

          </div>
        ))}

      </div>

      <button
        className="back-btn"
        onClick={() => navigate("/user-dashboard")}
      >
        Back to Dashboard
      </button>

    </div>
  );
}

export default UserComplaints;