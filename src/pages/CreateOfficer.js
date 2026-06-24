// import React, { useState } from "react";
// import axios from "axios";

// function CreateOfficer() {

//     const [officer, setOfficer] = useState({
//         name: "",
//         email: "",
//         password: "",
//         phoneNo: ""
//     });

//     const handleChange = (e) => {

//         setOfficer({
//             ...officer,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const response = await axios.post(
//                 "https://smartcitybackend-production-47ef.up.railway.app/officer/create",
//                 officer
//             );

//             alert("Officer Created");

//             console.log(response.data);

//         } catch(error) {

//             console.log(error);
//         }
//     };

//     return (

//         <div>

//             <h1>Create Officer</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Officer Name"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Officer Email"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     name="phoneNo"
//                     placeholder="Phone Number"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <button type="submit">
//                     Create Officer
//                 </button>

//             </form>

//         </div>
//     );
// }

// export default CreateOfficer;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../styles/CreateOfficer.css";

// function CreateOfficer() {

//     const [officer, setOfficer] = useState({
//         name: "",
//         email: "",
//         password: "",
//         phoneNo: "",
//         deptId: ""
//     });

//     const [departments, setDepartments] = useState([]);
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         fetchDepartments();
//     }, []);

//     const fetchDepartments = async () => {
//         try {
//             const response = await axios.get(
//                 "https://smartcitybackend-production-47ef.up.railway.app/department/all"
//             );

//             setDepartments(response.data);

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const handleChange = (e) => {
//         setOfficer({
//             ...officer,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {

//             const response = await axios.post(
//                 "https://smartcitybackend-production-47ef.up.railway.app/officer/create",
//                 officer
//             );

//             alert("Officer created successfully 🚀");

//             console.log(response.data);

//             setOfficer({
//                 name: "",
//                 email: "",
//                 password: "",
//                 phoneNo: "",
//                 deptId: ""
//             });

//         } catch (error) {

//             console.log(error);

//             alert("Failed to create officer ❌");

//         } finally {

//             setLoading(false);
//         }
//     };

//     return (
//         <div className="officer-container">

//             <h1>Create Officer</h1>

//             <form
//                 className="officer-form"
//                 onSubmit={handleSubmit}
//             >

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Officer Name"
//                     value={officer.name}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Officer Email"
//                     value={officer.email}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={officer.password}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="text"
//                     name="phoneNo"
//                     placeholder="Phone Number"
//                     value={officer.phoneNo}
//                     onChange={handleChange}
//                     required
//                 />

//                 <select
//                     name="deptId"
//                     value={officer.deptId}
//                     onChange={handleChange}
//                     required
//                 >
//                     <option value="">
//                         Select Department
//                     </option>

//                     {departments.map((dept) => (
//                         <option
//                             key={dept.deptId}
//                             value={dept.deptId}
//                         >
//                             {dept.deptName}
//                         </option>
//                     ))}
//                 </select>

//                 <button
//                     type="submit"
//                     disabled={loading}
//                 >
//                     {loading ? "Creating..." : "Create Officer"}
//                 </button>

//             </form>

//         </div>
//     );
// }

// export default CreateOfficer;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../styles/CreateOfficer.css";

// function CreateOfficer() {

//     const [officer, setOfficer] = useState({
//         name: "",
//         email: "",
//         password: "",
//         phoneNo: "",
//         deptId: ""
//     });

//     const [departments, setDepartments] = useState([]);
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         fetchDepartments();
//     }, []);

//     const fetchDepartments = async () => {
//         try {
//             const response = await axios.get(
//                 "https://smartcitybackend-production-47ef.up.railway.app/department/all"
//             );

//             setDepartments(response.data);

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const handleChange = (e) => {
//         setOfficer({
//             ...officer,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {

//             const response = await axios.post(
//                 "https://smartcitybackend-production-47ef.up.railway.app/officer/create",
//                 officer
//             );

//             alert("Officer created successfully 🚀");

//             console.log(response.data);

//             setOfficer({
//                 name: "",
//                 email: "",
//                 password: "",
//                 phoneNo: "",
//                 deptId: ""
//             });

//         } catch (error) {

//             console.log(error);

//             alert("Failed to create officer ❌");

//         } finally {

//             setLoading(false);
//         }
//     };

//     return (
//         <div className="officer-container">

//             <h1>Create Officer</h1>

//             <form
//                 className="officer-form"
//                 onSubmit={handleSubmit}
//             >

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Officer Name"
//                     value={officer.name}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Officer Email"
//                     value={officer.email}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={officer.password}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="text"
//                     name="phoneNo"
//                     placeholder="Phone Number"
//                     value={officer.phoneNo}
//                     onChange={handleChange}
//                     required
//                 />

//                 <select
//                     className="department-dropdown"
//                     name="deptId"
//                     value={officer.deptId}
//                     onChange={handleChange}
//                     required
//                 >
//                     <option value="">
//                         Select Department
//                     </option>

//                     {departments.map((dept) => (
//                         <option
//                             key={dept.deptId}
//                             value={dept.deptId}
//                         >
//                             {dept.deptName}
//                         </option>
//                     ))}
//                 </select>

//                 <button
//                     type="submit"
//                     disabled={loading}
//                 >
//                     {loading ? "Creating..." : "Create Officer"}
//                 </button>

//             </form>

//         </div>
//     );
// }

// export default CreateOfficer;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/CreateOfficer.css";

function CreateOfficer() {

    const navigate = useNavigate();

    const [officer, setOfficer] = useState({
        name: "",
        email: "",
        password: "",
        phoneNo: "",
        deptId: ""
    });

    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await axios.get(
                "https://smartcitybackend-production-47ef.up.railway.app/department/all"
            );

            setDepartments(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setOfficer({
            ...officer,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {

            const response = await axios.post(
                "https://smartcitybackend-production-47ef.up.railway.app/officer/create",
                officer
            );

            alert("Officer created successfully 🚀");

            console.log(response.data);

            setOfficer({
                name: "",
                email: "",
                password: "",
                phoneNo: "",
                deptId: ""
            });

        } catch (error) {

            console.log(error);

            alert("Failed to create officer ❌");

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="officer-container">

            <div className="officer-card">

                <button
                    className="back-btn"
                    onClick={() => navigate("/admin-dashboard")}
                >
                    ← Back
                </button>

                <h1>👮 Create Officer</h1>

                <p className="subtitle">
                    Assign officers to Smart City departments
                </p>

                <form
                    className="officer-form"
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Officer Name"
                        value={officer.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Officer Email"
                        value={officer.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={officer.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phoneNo"
                        placeholder="Phone Number"
                        value={officer.phoneNo}
                        onChange={handleChange}
                        required
                    />

                    <select
                        className="department-dropdown"
                        name="deptId"
                        value={officer.deptId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Select Department
                        </option>

                        {departments.map((dept) => (
                            <option
                                key={dept.deptId}
                                value={dept.deptId}
                            >
                                {dept.deptName}
                            </option>
                        ))}
                    </select>

                    <button
                        className="create-btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Officer"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateOfficer;