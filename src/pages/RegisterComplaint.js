// import React, { useState } from "react";

// import axios from "axios";

// import { useNavigate } from "react-router-dom";

// function RegisterComplaint() {

//     const navigate = useNavigate();

//     const [complaint, setComplaint] = useState({

//         originalDescription: "",

//         imageUrl: "",

//         location: "",

//         type: ""

//     });

//     const handleChange = (e) => {

//         setComplaint({

//             ...complaint,

//             [e.target.name]: e.target.value

//         });
//     };



//     //  Voice Recognition

//     const startVoiceRecognition = () => {

//         const SpeechRecognition =
//             window.SpeechRecognition ||
//             window.webkitSpeechRecognition;

//         if (!SpeechRecognition) {

//             alert("Speech Recognition not supported in this browser");

//             return;
//         }

//         const recognition = new SpeechRecognition();

//         recognition.lang = "en-IN";

//         recognition.start();

//         recognition.onresult = (event) => {

//             const voiceText =
//                 event.results[0][0].transcript;

//             setComplaint((prev) => ({

//                 ...prev,

//                 originalDescription: voiceText

//             }));
//         };

//         recognition.onerror = (event) => {

//             console.log(event.error);

//             alert("Voice Recognition Error");
//         };
//     };



//     const [imageFile, setImageFile] = useState(null);

//    const registerComplaint = async (e) => {

//     e.preventDefault();


      


   


//      const userId = sessionStorage.getItem("userId") || localStorage.getItem("userId");
//     if (!userId) {
//       alert("User not logged in – cannot register complaint.");
//       return;
//     }



//     try {

//         const formData = new FormData();

//         formData.append(
//             "originalDescription",
//             complaint.originalDescription
//         );

//         formData.append(
//             "location",
//             complaint.location
//         );

//         formData.append(
//             "type",
//             complaint.type
//         );

//         formData.append(
//             "image",
//             imageFile
//         );

//         console.log("UserId =", userId);
//          formData.append("userId", userId);  

//         const response = await axios.post(

//             "https://smartcitybackend-production-47ef.up.railway.app/complaint/register",

//             formData,

//             {
//                 headers: {
//                     "Content-Type": "multipart/form-data"
//                 }
//             }
//         );

//         console.log(response.data);

//         alert("Complaint Registered Successfully");

//         navigate("/user-dashboard");

//     } catch (error) {

//         console.log(error);

//         alert("Error while registering complaint");
//     }
// };

//      //  File Upload function

//     const handleFileChange = (e) => {

//         setImageFile(e.target.files[0]);
//     };




//     return (

//         <div>

//             <h1>Register Complaint</h1>

//             <hr />



//             <form onSubmit={registerComplaint}>



//                 <h3>Complaint Description</h3>

//                 <textarea
//                     name="originalDescription"
//                     placeholder="Speak or Enter Complaint Description"
//                     value={complaint.originalDescription}
//                     onChange={handleChange}
//                     rows="6"
//                     cols="60"
//                 />

//                 <br /><br />



//                 <button
//                     type="button"
//                     onClick={startVoiceRecognition}
//                 >

//                      Record voice

//                 </button>

//                 <br /><br />



//                  <h3>Upload Complaint Image</h3>

//                 <input
//                     type="file"
//                     accept="image/*"
//                     capture="environment"
//                     onChange={handleFileChange}
//                 />

              

//                 <br /><br />



//                 <input
//                     type="text"
//                     name="location"
//                     required
//                     placeholder="Enter Complaint Location"
//                     value={complaint.location}
//                     onChange={handleChange}
//                 />

//                 <br /><br />



//                 <select
//                     name="type"
//                     value={complaint.type}
//                     onChange={handleChange}
//                 >

//                     <option value="">
//                         Select Complaint Type
//                     </option>

//                     <option value="Low">
//                         Low
//                     </option>

//                     <option value="Medium">
//                         Medium
//                     </option>

//                     <option value="Critical">
//                         Critical
//                     </option>

//                 </select>

//                 <br /><br />



//                 <button type="submit">

//                     Register Complaint

//                 </button>

//             </form>

//         </div>
//     );
// }

// export default RegisterComplaint;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/RegisterComplaint.css";

function RegisterComplaint() {

    const navigate = useNavigate();

    const [complaint, setComplaint] = useState({

        originalDescription: "",
        imageUrl: "",
        location: "",
        type: ""

    });

    const [imageFile, setImageFile] = useState(null);

    const handleChange = (e) => {

        setComplaint({

            ...complaint,
            [e.target.name]: e.target.value

        });
    };

    const startVoiceRecognition = () => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            alert("Speech Recognition not supported in this browser");

            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";

        recognition.start();

        recognition.onresult = (event) => {

            const voiceText =
                event.results[0][0].transcript;

            setComplaint((prev) => ({

                ...prev,

                originalDescription: voiceText

            }));
        };

        recognition.onerror = (event) => {

            console.log(event.error);

            alert("Voice Recognition Error");
        };
    };

    const registerComplaint = async (e) => {

        e.preventDefault();

        const userId =
            sessionStorage.getItem("userId") ||
            localStorage.getItem("userId");

        if (!userId) {

            alert("User not logged in");

            return;
        }

        try {

            const formData = new FormData();

            formData.append(
                "originalDescription",
                complaint.originalDescription
            );

            formData.append(
                "location",
                complaint.location
            );

            formData.append(
                "type",
                complaint.type
            );

            formData.append(
                "image",
                imageFile
            );

            formData.append(
                "userId",
                userId
            );

            await axios.post(

                "https://smartcitybackend-production-47ef.up.railway.app/complaint/register",

                formData,

                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            alert("Complaint Registered Successfully");

            navigate("/user-dashboard");

        } catch (error) {

            console.log(error);

            alert("Error while registering complaint");
        }
    };

    const handleFileChange = (e) => {

        setImageFile(e.target.files[0]);
    };

    return (

        <div className="complaint-page">

            <div className="complaint-card">

                <button
    type="button"
    className="back-btn"
    onClick={() => navigate("/user-dashboard")}
>
    ← Back to Dashboard
</button>

                <h1>Register Complaint</h1>

                <form onSubmit={registerComplaint}>

                    <label>
                        Complaint Description
                    </label>

                    <textarea
                        name="originalDescription"
                        placeholder="Speak or Enter Complaint Description"
                        value={complaint.originalDescription}
                        onChange={handleChange}
                    />

                    <button
                        type="button"
                        className="voice-btn"
                        onClick={startVoiceRecognition}
                    >
                        🎤 Record Voice
                    </button>

                    <label>
                        Upload Complaint Image
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handleFileChange}
                    />

                    <label>
                        Complaint Location
                    </label>

                    <input
                        type="text"
                        name="location"
                        required
                        placeholder="Enter Complaint Location"
                        value={complaint.location}
                        onChange={handleChange}
                    />

                    <label>
                        Complaint Priority
                    </label>

                    <select
                        name="type"
                        value={complaint.type}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Complaint Type
                        </option>

                        <option value="Low">
                            Low
                        </option>

                        <option value="Medium">
                            Medium
                        </option>

                        <option value="Critical">
                            Critical
                        </option>

                    </select>

                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        Register Complaint
                    </button>

                </form>

            </div>

        </div>
    );
}

export default RegisterComplaint;