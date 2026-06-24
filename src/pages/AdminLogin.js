// import React, { useState } from "react";

// import axios from "axios";

// import { useNavigate } from "react-router-dom";

// function AdminLogin() {

//     const navigate = useNavigate();

//     const [admin, setAdmin] = useState({

//         email: "",
//         password: ""

//     });

//     const handleChange = (e) => {

//         setAdmin({

//             ...admin,

//             [e.target.name]: e.target.value

//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const response = await axios.post(

//                 "https://smartcitybackend-production-47ef.up.railway.app/admin/login",

//                 admin

//             );

//             localStorage.setItem(
//                 "admin",
//                 JSON.stringify(response.data)
//             );

//             alert("Login Successful");

//             console.log(response.data);

//             navigate("/admin-dashboard");

//         } catch(error) {

//             alert("Invalid Credentials");

//             console.log(error);

//         }
//     };

//     return (

//         <div>

//             <h1>Admin Login</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Admin Email"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Admin Password"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <button type="submit">

//                     Login

//                 </button>

//             </form>

//         </div>
//     );
// }

// export default AdminLogin;


// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../styles/AdminLogin.css";

// function AdminLogin() {

//     const navigate = useNavigate();

//     const [admin, setAdmin] = useState({

//         email: "",
//         password: ""

//     });

//     const handleChange = (e) => {

//         setAdmin({

//             ...admin,

//             [e.target.name]: e.target.value

//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const response = await axios.post(

//                 "https://smartcitybackend-production-47ef.up.railway.app/admin/login",

//                 admin

//             );

//             localStorage.setItem(
//                 "admin",
//                 JSON.stringify(response.data)
//             );

//             alert("Login Successful");

//             console.log(response.data);

//             navigate("/admin-dashboard");

//         } catch (error) {

//             alert("Invalid Credentials");

//             console.log(error);

//         }
//     };

//     return (

//         <div className="admin-login-container">

//             <div className="admin-login-card">

//                 <h1>Admin Login</h1>

//                 <form onSubmit={handleSubmit}>

//                     <input
//                         type="email"
//                         name="email"
//                         placeholder="Admin Email"
//                         onChange={handleChange}
//                     />

//                     <input
//                         type="password"
//                         name="password"
//                         placeholder="Admin Password"
//                         onChange={handleChange}
//                     />

//                     <button type="submit">

//                         Login

//                     </button>

//                 </form>

//             </div>

//         </div>
//     );
// }

// export default AdminLogin;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/AdminLogin.css";

function AdminLogin() {

    const navigate = useNavigate();

    const [admin, setAdmin] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setAdmin({
            ...admin,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "https://smartcitybackend-production-47ef.up.railway.app/admin/login",
                admin
            );

            localStorage.setItem(
                "admin",
                JSON.stringify(response.data)
            );

            alert("Login Successful");

            navigate("/admin-dashboard");

        } catch (error) {

            console.log(error);
            alert("Invalid Credentials");

        }
    };

    return (

        <div className="admin-login-container">

            <div className="admin-login-card">

                <div className="admin-header">

                    <div className="admin-icon">
                        🛡️
                    </div>

                    <h1>Admin Portal</h1>

                    <p>
                        Government Administration Access
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Admin Email"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        className="login-btn"
                    >
                        Login
                    </button>

                </form>

                <button
                    className="back-btn"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>

            </div>

        </div>
    );
}

export default AdminLogin;