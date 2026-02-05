import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="contact-page">
            <div className="contact-card">
                {!submitted ? (
                    <>
                        <h1 className="contact-title">Get in Touch</h1>
                        <p className="contact-subtitle">Have questions? We'd love to hear from you.</p>

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    rows="4"
                                    required
                                    placeholder="How can we help?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="contact-btn">
                                Send Message
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <h2>Message Sent!</h2>
                        <p>Our team will reach out to you at {formData.email} within 24 hours.</p>
                        <button onClick={() => setSubmitted(false)} className="contact-btn" style={{ fontSize: '0.9rem' }}>
                            Send Another Message
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Contact;
