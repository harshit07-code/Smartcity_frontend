// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function OfficerLogin() {

//     const navigate = useNavigate();

//     const [officer, setOfficer] = useState({

//         email: "",
//         password: ""

//     });

//     // Handle Input Change
//     const handleChange = (e) => {

//         setOfficer({

//             ...officer,
//             [e.target.name]: e.target.value

//         });
//     };

//     // Handle Login
//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const response = await axios.post(

//                 "https://smartcitybackend-production-47ef.up.railway.app/officer/login",

//                 {
//                     email: officer.email,
//                     password: officer.password
//                 }

//             );

//             console.log("Officer Data:", response.data);

//             alert("Login Successful");
//             localStorage.setItem(
//     "officer",
//     JSON.stringify(response.data)
// );

//             // Navigate after login
//             navigate("/officer-dashboard");

//         } catch (error) {

//             console.log(error);

//             alert("Invalid Credentials");
//         }
//     };

//     return (

//         <div>

//             <h1>Officer Login</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Officer Email"
//                     value={officer.email}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Officer Password"
//                     value={officer.password}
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

// export default OfficerLogin;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/OfficerLogin.css";

function OfficerLogin() {

    const navigate = useNavigate();

    const [officer, setOfficer] = useState({

        email: "",
        password: ""

    });

    const handleChange = (e) => {

        setOfficer({

            ...officer,
            [e.target.name]: e.target.value

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(

                "https://smartcitybackend-production-47ef.up.railway.app/officer/login",

                {
                    email: officer.email,
                    password: officer.password
                }

            );

            console.log("Officer Data:", response.data);

            alert("Login Successful");

            localStorage.setItem(
                "officer",
                JSON.stringify(response.data)
            );

            navigate("/officer-dashboard");

        } catch (error) {

            console.log(error);

            alert("Invalid Credentials");
        }
    };

    return (

        <div className="officer-login-container">

            <div className="officer-login-card">

                <h1>Officer Login</h1>

                <p className="officer-subtitle">
                    Authorized Government Officer Access
                </p>

                <form onSubmit={handleSubmit}>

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
                        placeholder="Officer Password"
                        value={officer.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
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

export default OfficerLogin;