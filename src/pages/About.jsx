import React from "react";
import "./About.css";

const About = () => {
    return (
        <div className="about-page">
            <div className="about-content">
                <h1 className="about-title">Our Story</h1>
                <p className="about-text">
                    Welcome to SAK Bus Booking, your premier destination for safe, reliable, and comfortable travel.
                    Founded with a vision to revolutionize road travel, we bridge the gap between cities with top-tier
                    service and cutting-edge technology.
                </p>

                <div className="about-stats">
                    <div className="stat-card">
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Cities</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">200+</span>
                        <span className="stat-label">Buses</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">10k+</span>
                        <span className="stat-label">Happy Riders</span>
                    </div>
                </div>
            </div>

            <div className="features-section" style={{ marginTop: "3rem" }}>
                <div className="feature-item">
                    <div className="feature-icon">🚀</div>
                    <div className="feature-title">Fast Booking</div>
                    <div className="feature-desc">Book your tickets in seconds with our optimized platform.</div>
                </div>
                <div className="feature-item">
                    <div className="feature-icon">🤝</div>
                    <div className="feature-title">Trusted Partners</div>
                    <div className="feature-desc">We work with only the best bus operators to ensure quality.</div>
                </div>
            </div>
        </div>
    );
};

export default About;
