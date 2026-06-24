// import React from "react";
// import { Link } from "react-router-dom";

// function LandingPage() {

//     return (

//         <div>

//             <h1>Smart City Complaint System</h1>

//             <p>
//                 A platform where citizens can register complaints
//                 and track complaint progress easily.
//             </p>

//             <hr />

//             <h2>Features</h2>

//             <ul>

//                 <li>Authorized users can register complaints</li>

//                 <li>Track complaint progress live</li>

//                 <li>View officer handling the complaint</li>

//                 <li>See officer contact details</li>

//                 <li>View all city departments</li>

//                 <li>View officers of departments</li>

//                 <li>See total complaints registered</li>

//                 <li>Give feedback to administration</li>

//             </ul>

//             <hr />

//             <h2>Login Portals</h2>

//             <Link to="/user-login">
//                 <button>Login as User</button>
//             </Link>

//             <br /><br />

//             <Link to="/officer-login">
//                 <button>Login as Officer</button>
//             </Link>

//             <br /><br />

//             <Link to="/admin-login">
//                 <button>Login as Admin</button>
//             </Link>

//             <br /><br />

//             <Link to="/user-register">
//                 <button>New User Register</button>
//             </Link>

//             <hr />

//             <h2>Feedback</h2>

//             <textarea
//                 rows="5"
//                 cols="50"
//                 placeholder="Enter your feedback"
//             />

//             <br /><br />

//             <button>Submit Feedback</button>

//         </div>
//     );
// }

// export default LandingPage;

import React from "react";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";

function LandingPage() {
    return (
        <main className="landing">

            {/* background layer */}
            <div className="bg-image"></div>

            {/* HEADER */}
            <header className="top-bar">
                <div className="logo">🏛 Smart City Portal</div>
                <div className="tagline">Towards a Cleaner & Smarter City</div>
            </header>

            {/* HERO */}
            <section className="hero">
                <h1>Smart City AI Complaint System</h1>
                <p>
                    A unified platform for citizens to report civic issues like
                    garbage dumping, water leakage, and road damage with real-time tracking.
                </p>
            </section>

            {/* FEATURES */}
            <section className="features">
                <h2>System Features</h2>

                <div className="feature-grid">
                    <div>✔ Instant complaint registration</div>
                    <div>✔ AI-based department routing</div>
                    <div>✔ Live complaint tracking</div>
                    <div>✔ Officer assignment transparency</div>
                    <div>✔ Fast resolution system</div>
                    <div>✔ City issue monitoring</div>
                </div>
            </section>

            {/* PORTAL CARDS */}
            <section className="portal">
                <h2>Access Portal</h2>

                <div className="portal-grid">

                    <Link to="/user-login" className="card citizen">
                        Citizen Login
                    </Link>

                    <Link to="/officer-login" className="card officer">
                        Officer Login
                    </Link>

                    <Link to="/admin-login" className="card admin">
                        Admin Login
                    </Link>

                    <Link to="/user-register" className="card register">
                        New Registration
                    </Link>

                </div>
            </section>

            {/* FOOTER */}
            <footer className="footer">
                © Smart City AI Complaint System | Clean City Initiative
            </footer>

        </main>
    );
}

export default LandingPage;
