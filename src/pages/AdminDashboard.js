// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../styles/AdminDashboard.css";

// function AdminDashboard() {

//     const admin = JSON.parse(localStorage.getItem("admin"));

//     const navigate = useNavigate();

//     const [departments, setDepartments] = useState([]);
//      const [selectedDepartment, setSelectedDepartment] = useState("");

//     const [officers, setOfficers] = useState([]);

//     useEffect(() => {

//         loadDepartments();

//     }, []);

//     // Logout function
    
//     const handleLogout = () => {

//     localStorage.removeItem("admin");

//     navigate("/");
// };

//     const loadDepartments = async () => {

//         try {

//             const response = await axios.get(
//                 "https://smartcitybackend-production-47ef.up.railway.app/department/names"
//             );
//              console.log(response.data);
//             setDepartments(response.data);

//         } catch (error) {

//             console.log("Error occurred while department Loading in AdminDashboard");
//         }
//     };
//      const handleDepartmentChange = async (e) => {

//         const deptId = e.target.value;

//         setSelectedDepartment(deptId);

//         try {

//             const response = await axios.get(
//                 `https://smartcitybackend-production-47ef.up.railway.app/officer/department/${deptId}`
//             );

//             setOfficers(response.data);

//         } catch (error) {

//             console.log(error);
//         }
//     };


//     return (

//         <div className="admin-dashboard">

//           <h1 className="dashboard-title">
//     Admin Dashboard
// </h1>

            

//             {/* <h2>Admin Details</h2>
//              <p>
//                 <b>Name:</b> {admin.name}
//             </p>

//             <p>
//                 <b>Name:</b>{admin.email}
//             </p> */}

//             <div className="admin-card">

//     <h2>Admin Details</h2>

//     <p>
//         <b>Name :</b> {admin.name}
//     </p>

//     <p>
//         <b>Email :</b> {admin.email}
//     </p>

// </div>

           

            

//             {/* <h2>Admin Functions</h2>

//             <ul>

//                 <li>Add Departments</li>

//                 <li>Add Officers</li>

//                 <li>View All Complaints</li>

//                 <li>View Total Complaints</li>

//                 <li>Manage Users</li>

//                 <li>Manage Officers</li>

//             </ul> */}

// <div className="function-card">

//     <h2>Admin Functions</h2>

//     <ul>

//         <li>Add Departments</li>

//         <li>Add Officers</li>

//         <li>View All Complaints</li>

//         <li>View Total Complaints</li>

//         <li>Manage Users</li>

//         <li>Manage Officers</li>

//     </ul>

// </div>
            

//            <div className="action-buttons">

//     <button
//         className="create-officer-btn"
//         onClick={() => navigate("/create-officer")}
//     >
//         Create Officer
//     </button>

//     <button
//         className="create-department-btn"
//         onClick={() => navigate("/create-department")}
//     >
//         Create Department
//     </button>

//     <button
//         className="create-admin-btn"
//         onClick={() => navigate("/create-admin")}
//     >
//         Create Admin
//     </button>

// </div>

            

//             <div className="department-section">

//     <h2>All Departments</h2>

//     <div className="department-grid">

//         {
//             departments.length > 0 ?

//                 departments.map((dept, index) => (

//                     <div
//                         className="department-card"
//                         key={dept.deptId}
//                     >

//                         <h3>
//                             {index + 1}. {dept.deptName}
//                         </h3>

//                     </div>

//                 ))

//                 :

//                 <p>No Departments Found</p>
//         }

//     </div>

// </div>





//       <div className="select-section">

//     <h2>Select Department</h2>

//     <select
//         value={selectedDepartment}
//         onChange={handleDepartmentChange}
//     >

//         <option value="">
//             Select Department
//         </option>

//         {
//             departments.map((dept) => (

//                 <option
//                     key={dept.deptId}
//                     value={dept.deptId}
//                 >
//                     {dept.deptName}
//                 </option>

//             ))
//         }

//     </select>

// </div>

                    
//              <div className="officer-section">

//     <h2>Department Officers</h2>

//     <div className="officer-grid">

//         {
//             officers.length > 0 ?

//                 officers.map((officer, index) => (

//                     <div
//                         className="officer-card"
//                         key={officer.officerId}
//                     >

//                         <h3>
//                             {index + 1}. {officer.name}
//                         </h3>

//                         <p>
//                             <b>Email :</b>
//                             {" "}
//                             {officer.email}
//                         </p>

//                         <p>
//                             <b>Phone :</b>
//                             {" "}
//                             {officer.phoneNo}
//                         </p>

//                     </div>

//                 ))

//                 :

//                 <p>No Officers Found</p>
//         }

//     </div>

// </div>
//                 <button
//     className="logout-btn"
//     onClick={handleLogout}
// >
//     Logout
// </button>
            

//         </div>
//     );
// }

// export default AdminDashboard;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminDashboard() {

    const admin = JSON.parse(localStorage.getItem("admin"));

    const navigate = useNavigate();

    const [departments, setDepartments] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [officers, setOfficers] = useState([]);

    useEffect(() => {

        loadDepartments();

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("admin");

        navigate("/");
    };

    const loadDepartments = async () => {

        try {

            const response = await axios.get(
                "https://smartcitybackend-production-47ef.up.railway.app/department/names"
            );

            console.log(response.data);

            setDepartments(response.data);

        } catch (error) {

            console.log(
                "Error occurred while department Loading in AdminDashboard"
            );
        }
    };

    const handleDepartmentChange = async (e) => {

        const deptId = e.target.value;

        setSelectedDepartment(deptId);

        try {

            const response = await axios.get(
                `https://smartcitybackend-production-47ef.up.railway.app/officer/department/${deptId}`
            );

            setOfficers(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="admin-dashboard">

            <div className="dashboard-overlay">

                <h1 className="dashboard-title">
                    🏙️ Smart City Admin Dashboard
                </h1>

                <p className="dashboard-subtitle">
                    Manage Departments, Officers and City Complaint Operations
                </p>

                <div className="admin-card">

                    <h2>👤 Admin Details</h2>

                    <p>
                        <b>Name :</b> {admin.name}
                    </p>

                    <p>
                        <b>Email :</b> {admin.email}
                    </p>

                </div>

                <div className="function-card">

                    <h2>⚙️ Admin Functions</h2>

                    <ul>

                        <li>Add Departments</li>

                        <li>Add Officers</li>

                        <li>View All Complaints</li>

                        <li>View Total Complaints</li>

                        <li>Manage Users</li>

                        <li>Manage Officers</li>

                    </ul>

                </div>

                <div className="action-buttons">

                    <button
                        className="create-officer-btn"
                        onClick={() => navigate("/create-officer")}
                    >
                        👮 Create Officer
                    </button>

                    <button
                        className="create-department-btn"
                        onClick={() => navigate("/create-department")}
                    >
                        🏢 Create Department
                    </button>

                    <button
                        className="create-admin-btn"
                        onClick={() => navigate("/create-admin")}
                    >
                        🛡️ Create Admin
                    </button>

                </div>

                <div className="department-section">

                    <h2>🏢 All Departments</h2>

                    <div className="department-grid">

                        {
                            departments.length > 0 ?

                                departments.map((dept, index) => (

                                    <div
                                        className="department-card"
                                        key={dept.deptId}
                                    >

                                        <h3>
                                            {index + 1}. {dept.deptName}
                                        </h3>

                                    </div>

                                ))

                                :

                                <p>No Departments Found</p>
                        }

                    </div>

                </div>

                {/* <div className="select-section"> */}

                    {/* <h2>🔍 Select Department</h2> */}

                    {/* <select
                        value={selectedDepartment}
                        onChange={handleDepartmentChange}
                    >

                        <option value="">
                            Select Department
                        </option>

                        {
                            departments.map((dept) => (

                                <option
                                    key={dept.deptId}
                                    value={dept.deptId}
                                >
                                    {dept.deptName}
                                </option>

                            ))
                        }

                    </select> */}

                {/* </div> */}

                <div className="officer-section">

                    <h2>👮 Department Officers</h2>

                    <div className="officer-grid">

                        {/* {
                            officers.length > 0 ?

                                officers.map((officer, index) => (

                                    <div
                                        className="officer-card"
                                        key={officer.officerId}
                                    >

                                        <h3>
                                            {index + 1}. {officer.name}
                                        </h3>

                                        <p>
                                            <b>Email :</b>
                                            {" "}
                                            {officer.email}
                                        </p>

                                        <p>
                                            <b>Phone :</b>
                                            {" "}
                                            {officer.phoneNo}
                                        </p>

                                    </div>

                                ))

                                : */}

                                 {/* <p>No Officers Found</p> */}
                        {/* // } */}

                     </div>

                 </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    🚪 Logout
                </button>

            </div>

        </div>
    );
}

export default AdminDashboard;