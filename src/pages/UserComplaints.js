
import { useEffect, useState } from "react";
import axios from "axios";
import api from "../api";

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

        const response = await api.get(
          `/user/complaints/user/${userId}`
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

      const response = await api.get(
        `/officer/officerDetails/${officerId}`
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

      const response = await api.get(
        `/complaint/details/${complaintId}`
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
