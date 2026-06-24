// import React, { useState } from "react";
// import axios from "axios";

// function CreateDepartment() {

//     const [department, setDepartment] = useState({

//         deptName: "",
//         description: ""

//     });

//     const handleChange = (e) => {

//         setDepartment({

//             ...department,
//             [e.target.name]: e.target.value

//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const response = await axios.post(

//                 "https://smartcitybackend-production-47ef.up.railway.app/department/create",
//                 department

//             );

//             console.log(response.data);

//             alert("Department Created Successfully");

//         } catch(error) {

//             console.log(error);

//             alert("Error Creating Department");
//         }
//     };

//     return (

//         <div>

//             <h1>Create Department</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="deptName"
//                     placeholder="Department Name"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

                

//                 <br /><br />

//                 <button type="submit">

//                     Create Department

//                 </button>

//             </form>

//         </div>
//     );
// }

// export default CreateDepartment;
// import React, { useState } from "react";

// import axios from "axios";
// import "../styles/CreateDepartment.css";



// function CreateDepartment() {
//     const [department, setDepartment] = useState({
//         deptName: "",
//         description: ""
//     });

    

//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         setDepartment({
//             ...department,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {
//             const response = await axios.post(
//                 "https://smartcitybackend-production-47ef.up.railway.app/department/create",
//                 department
//             );

//             console.log(response.data);
//             alert("Department created successfully 🚀");

//             setDepartment({
//                 deptName: "",
//                 description: ""
//             });

//         } catch (error) {
//             console.log(error);
//             alert("Error creating department ❌");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="dept-container">
//             <h1>Create Department</h1>

//             <form className="dept-form" onSubmit={handleSubmit}>
//                 <input
//                     type="text"
//                     name="deptName"
//                     placeholder="Department Name"
//                     value={department.deptName}
//                     onChange={handleChange}
//                     required
//                 />

//                 <textarea
//                     name="description"
//                     placeholder="Department Description"
//                     value={department.description}
//                     onChange={handleChange}
//                     required
//                 />

//                 <button type="submit" disabled={loading}>
//                     {loading ? "Creating..." : "Create Department"}
//                 </button>
//             </form>
//         </div>
//     );
// }

// export default CreateDepartment;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/CreateDepartment.css";

function CreateDepartment() {

    const navigate = useNavigate();

    const [department, setDepartment] = useState({
        deptName: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setDepartment({
            ...department,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {

            const response = await axios.post(
                "https://smartcitybackend-production-47ef.up.railway.app/department/create",
                department
            );

            console.log(response.data);

            alert("Department created successfully 🚀");

            setDepartment({
                deptName: "",
                description: ""
            });

        } catch (error) {

            console.log(error);

            alert("Error creating department ❌");

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="dept-container">

            <div className="dept-card">

                <button
                    className="back-btn"
                    onClick={() => navigate("/admin-dashboard")}
                >
                    ← Back
                </button>

                <div className="dept-header">

                    <h1>🏢 Create Department</h1>

                    <p>
                        Add new departments for the Smart City Complaint System
                    </p>

                </div>

                <div className="info-box">

                    <div>
                        ⚡ Faster Complaint Routing
                    </div>

                    <div>
                        🏙️ Better City Management
                    </div>

                    <div>
                        👮 Officer Assignment
                    </div>

                </div>

                <form
                    className="dept-form"
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        name="deptName"
                        placeholder="Department Name"
                        value={department.deptName}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Department Description"
                        value={department.description}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Department"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateDepartment;