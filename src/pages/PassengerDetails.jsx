import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PassengerDetails.css";

const PassengerDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.selectedSeats) {
    return <h2 style={{ padding: "30px" }}>No booking data found</h2>;
  }

  // store passenger data seat-wise
  const [passengers, setPassengers] = useState(
    state.selectedSeats.map((seat) => ({
      seat,
      name: "",
      age: "",
      gender: "Male",
    }))
  );

  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const submit = () => {
    // simple validation
    for (let p of passengers) {
      if (!p.name || !p.age) {
        alert("Please fill all passenger details");
        return;
      }
    }

    navigate("/payment", {
      state: {
        ...state,
        passengers,
      },
    });
  };

  return (
    <div className="passenger-page">
      <div className="passenger-card">
        <h2>Passenger Details</h2>
        <p>Enter details for each selected seat</p>

        <div className="seat-info">
          Seats Selected: {state.selectedSeats.join(", ")}
        </div>

        {passengers.map((p, index) => (
          <div key={p.seat} className="input-group">
            <label>Seat {p.seat}</label>

            <input
              type="text"
              placeholder="Passenger Name"
              value={p.name}
              onChange={(e) =>
                handleChange(index, "name", e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Age"
              value={p.age}
              onChange={(e) =>
                handleChange(index, "age", e.target.value)
              }
            />

            <select
              value={p.gender}
              onChange={(e) =>
                handleChange(index, "gender", e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                marginTop: "10px",
              }}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        ))}

        <button className="proceed-btn" onClick={submit}>
          Continue to Payment
        </button>
      </div>
    </div>
  );
};

export default PassengerDetails;
