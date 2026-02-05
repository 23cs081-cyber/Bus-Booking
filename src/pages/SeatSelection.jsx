import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "./SeatSelection.css";

const SeatSelection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const [bus, setBus] = useState(location.state || null);
  const [bookings, setBookings] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Bus & Bookings
  useEffect(() => {
    const fetchData = async () => {
      try {
        // If bus data isn't in state, fetch it
        let busData = bus;
        if (!busData) {
          const busRes = await api.get(`/buses/${id}`);
          busData = busRes.data;
          setBus(busData);
        }

        // Fetch bookings for this bus
        const bookingRes = await api.get(`/bookings?busId=${id}`);
        setBookings(bookingRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, [id, bus]);

  // Generate Seats based on Bus Type
  const generateSeats = () => {
    if (!bus) return { lower: [], upper: [] };

    const isSleeper = bus.type.toLowerCase().includes("sleeper");
    const totalSeats = bus.totalSeats || 40;
    const seats = [];

    // Get all booked seat numbers from bookings
    const bookedSeatNumbers = bookings.flatMap(b => b.seats);

    for (let i = 1; i <= totalSeats; i++) {
      let deck = "lower";
      if (isSleeper && i > totalSeats / 2) deck = "upper";

      seats.push({
        id: i,
        deck,
        isSleeper,
        isBooked: bookedSeatNumbers.includes(i),
        isLadies: i % 10 === 0, // Mock: Every 10th seat is for ladies
      });
    }

    return {
      lower: seats.filter(s => s.deck === "lower"),
      upper: seats.filter(s => s.deck === "upper"),
    };
  };

  const { lower, upper } = generateSeats();

  const toggleSeat = (seat) => {
    if (seat.isBooked) return;

    setSelectedSeats(prev => {
      if (prev.includes(seat.id)) {
        return prev.filter(s => s !== seat.id);
      } else {
        if (prev.length >= 6) {
          alert("You can select a maximum of 6 seats");
          return prev;
        }
        return [...prev, seat.id];
      }
    });
  };

  const proceed = () => {
    if (selectedSeats.length === 0) {
      alert("Select at least one seat");
      return;
    }

    if (!user) {
      alert("Please login to proceed with booking.");
      navigate("/login", {
        state: {
          from: "/passenger-details",
          bus,
          selectedSeats,
          totalAmount: selectedSeats.length * bus.fare
        }
      });
      return;
    }

    navigate("/passenger-details", {
      state: {
        bus,
        selectedSeats,
        totalAmount: selectedSeats.length * bus.fare
      }
    });
  };

  if (loading) return <div className="loading-state">Loading Seat Map...</div>;
  if (!bus) return <div className="error-state">Bus not found</div>;

  const isSleeper = bus.type.toLowerCase().includes("sleeper");

  const renderSeat = (seat) => (
    <div
      key={seat.id}
      className={`seat-item 
        ${seat.isSleeper ? "sleeper" : "seater"} 
        ${seat.isBooked ? "booked" : ""} 
        ${selectedSeats.includes(seat.id) ? "selected" : ""} 
        ${seat.isLadies ? "ladies" : ""}`}
      onClick={() => toggleSeat(seat)}
      title={`Seat ${seat.id} - ₹${bus.fare}`}
    >
      <span className="seat-num">{seat.id}</span>
    </div>
  );

  return (
    <div className="seat-selection-container">
      <div className="bus-info-header">
        <div>
          <h2>{bus.name}</h2>
          <p className="sub-text">{bus.type} | {bus.source} → {bus.destination}</p>
        </div>
        <div className="trip-time">
          <h3>{bus.time}</h3>
        </div>
      </div>

      <div className="seat-layout-wrapper">
        <div className="seat-map-container">
          <div className="deck-label">Lower Deck</div>
          <div className={`seats-grid ${isSleeper ? "sleeper-grid" : "seater-grid"}`}>
            {lower.map(renderSeat)}
          </div>

          {upper.length > 0 && (
            <>
              <div className="deck-label">Upper Deck</div>
              <div className="seats-grid sleeper-grid">
                {upper.map(renderSeat)}
              </div>
            </>
          )}
        </div>

        <div className="booking-summary-panel">
          <h3>Booking Summary</h3>
          <div className="legend-box">
            <div className="legend-item"><span className="indicator available"></span> Available</div>
            <div className="legend-item"><span className="indicator selected"></span> Selected</div>
            <div className="legend-item"><span className="indicator booked"></span> Booked</div>
            <div className="legend-item"><span className="indicator ladies"></span> Ladies</div>
          </div>

          <div className="selected-seats-info">
            <p><strong>Selected Seats:</strong> {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</p>
            <p><strong>Total Fare:</strong> ₹ {selectedSeats.length * bus.fare}</p>
          </div>

          <button
            className="proceed-btn"
            onClick={proceed}
            disabled={selectedSeats.length === 0}
          >
            Proceed to Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
