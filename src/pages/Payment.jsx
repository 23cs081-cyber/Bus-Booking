import React, { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "./payment.css";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!user) {
      alert("Please login to proceed with booking.");
      navigate("/login", { state: { from: location.pathname, ...state } });
    }
  }, [user, navigate]);

  // Validate State
  if (!state || !state.bus || !state.selectedSeats) {
    return (
      <div className="payment-page">
        <div className="payment-card error-card">
          <h2>No booking data available</h2>
          <button className="back-home" onClick={() => navigate("/")}>
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const { bus, selectedSeats, totalAmount, passengers } = state;


  const handlePayment = async () => {
    // Generate Booking Data
    const bookingData = {
      busId: bus.id,
      name: passengers[0].name, // taking first passenger as name for simple booking list
      email: user.email,
      seats: selectedSeats,
      date: bus.date || "2026-02-10",
      totalAmount: totalAmount,
      passengers: passengers
    };

    try {
      await api.post("/bookings", bookingData);

      // Navigate to confirmation with success data
      navigate("/confirmation", {
        state: {
          bookingId: "BKG" + Math.floor(Math.random() * 10000),
          bus,
          selectedSeats,
          totalAmount,
          date: bookingData.date
        }
      });
    } catch (err) {
      alert("Payment failed! Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="payment-summary">
          <h2>Trip Details</h2>
          <div className="summary-row">
            <span>Bus:</span>
            <strong>{bus.name}</strong>
          </div>
          <div className="summary-row">
            <span>Route:</span>
            <strong>{bus.source} → {bus.destination}</strong>
          </div>
          <div className="summary-row">
            <span>Date:</span>
            <strong>{bus.date || "2026-02-10"}</strong> {/* Default date if missing */}
          </div>
          <div className="summary-row">
            <span>Seats:</span>
            <strong>{selectedSeats.join(", ")}</strong>
          </div>
          <div className="summary-row total">
            <span>Total Amount:</span>
            <strong>₹{totalAmount}</strong>
          </div>
        </div>

        <div className="payment-methods">
          <h2>Select Payment Method</h2>
          <div className="method-option">
            <input type="radio" name="payment" id="upi" defaultChecked />
            <label htmlFor="upi">UPI / GPay / PhonePe</label>
          </div>
          <div className="method-option">
            <input type="radio" name="payment" id="card" />
            <label htmlFor="card">Credit / Debit Card</label>
          </div>
          <div className="method-option">
            <input type="radio" name="payment" id="netbanking" />
            <label htmlFor="netbanking">Net Banking</label>
          </div>

          <button className="pay-btn" onClick={handlePayment}>
            Pay ₹{totalAmount}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
