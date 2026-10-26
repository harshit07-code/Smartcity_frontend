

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
