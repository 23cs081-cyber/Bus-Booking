import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./BusListing.css";

const BusListing = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from || "";
  const to = location.state?.to || "";
  const date = location.state?.date || "";

  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/buses")
      .then((res) => {
        let result = res.data;

        // ✅ Filter ONLY if from & to exist
        if (from && to) {
          result = result.filter(
            (bus) =>
              bus.source.trim().toLowerCase() === from.trim().toLowerCase() &&
              bus.destination.trim().toLowerCase() === to.trim().toLowerCase()
          );
        }

        setBuses(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch buses. Please ensure the backend server is running.");
        setLoading(false);
      });
  }, [from, to]);

  if (loading) return <h2 style={{ padding: 40 }}>Loading buses...</h2>;
  if (error) return <h2 style={{ padding: 40, color: "red" }}>{error}</h2>;

  return (
    <div className="bus-page">
      <div className="search-summary">
        <h2>
          {from && to ? `${from} → ${to}` : "All Available Buses"}
        </h2>
        {date && <p>Travel Date: {date}</p>}
        <p>{buses.length} buses found</p>
      </div>

      <div className="bus-layout">
        {/* FILTER SIDEBAR */}
        <aside className="filters">
          <h4>Filters</h4>
          <label><input type="checkbox" /> AC</label>
          <label><input type="checkbox" /> Sleeper</label>
          <label><input type="checkbox" /> Seater</label>
          <label><input type="checkbox" /> Night</label>
        </aside>

        {/* BUS LIST */}
        <section className="bus-list">
          {buses.length === 0 && <p>No buses found</p>}

          {buses.map((bus) => (
            <div key={bus.id} className="bus-card">
              <div className="bus-left">
                <h3>{bus.name}</h3>
                <p>{bus.type || "AC Sleeper (2+1)"}</p>
                <span className="rating">⭐ {bus.rating || 4.5}</span>
              </div>

              <div className="bus-mid">
                <h4>{bus.time}</h4>
                <p>{bus.source} → {bus.destination}</p>
              </div>

              <div className="bus-right">
                <h3>₹{bus.fare}</h3>
                <button
                  onClick={() =>
                    navigate(`/seat-selection/${bus.id}`, { state: bus })
                  }
                >
                  View Seats
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default BusListing;
