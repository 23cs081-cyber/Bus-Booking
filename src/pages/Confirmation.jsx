import React, { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Confirmation.css";

const Confirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  if (!state || !state.bus || !state.selectedSeats) {
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <h2>No booking details found</h2>
          <button className="back-home" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const { bus, selectedSeats, bookingId, date, totalAmount } = state;

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        {/* Animated success circle */}
        <div className="success-circle">✓</div>

        <h1>🎉 Booking Confirmed!</h1>
        <p className="booking-id">Booking ID: {bookingId}</p>

        {/* Ticket Box */}
        <div className="ticket-box">
          <h3>Booking Details</h3>
          <div className="ticket-row">
            <strong>Bus:</strong> <span>{bus.name}</span>
          </div>
          <div className="ticket-row">
            <strong>Route:</strong> <span>{bus.source} → {bus.destination}</span>
          </div>
          <div className="ticket-row">
            <strong>Seats:</strong> <span>{selectedSeats.join(", ")}</span>
          </div>
          <div className="ticket-row">
            <strong>Date:</strong> <span>{date || bus.date || "2026-02-10"}</span>
          </div>
          <div className="ticket-row total">
            <strong>Amount Paid:</strong> <span>₹{totalAmount}</span>
          </div>
        </div>

        <p>Thank you for booking with</p>
        <h2>SAK Bus Booking</h2>

        <div className="confirmation-actions">
          <button className="back-home" onClick={() => navigate("/")}>
            Back to Home
          </button>
          <button className="go-dashboard" onClick={() => navigate("/user-dashboard")}>
            View in Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
