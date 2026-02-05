import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate("/");
    }
  }, [user, navigate]);
  const [buses, setBuses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newBus, setNewBus] = useState({
    name: "",
    source: "",
    destination: "",
    time: "",
    fare: "",
    totalSeats: 40,
    type: "AC Sleeper"
  });

  const fetchBuses = async () => {
    try {
      const res = await api.get("/buses");
      setBuses(res.data);
    } catch (err) {
      console.error(err);
      showToast("Failed to load buses", "error");
    }
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this bus?")) {
      try {
        await api.delete(`/buses/${id}`);
        showToast("Bus deleted successfully", "success");
        setBuses(buses.filter(bus => bus.id !== id));
      } catch (err) {
        showToast("Failed to delete bus", "error");
      }
    }
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/buses", newBus);
      setBuses([...buses, res.data]);
      setShowModal(false);
      showToast("Bus added successfully", "success");
      setNewBus({ name: "", source: "", destination: "", time: "", fare: "", totalSeats: 40, type: "AC Sleeper" });
    } catch (err) {
      showToast("Failed to add bus", "error");
    }
  };

  return (
    <div className="admin-container">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button className="add-btn" onClick={() => setShowModal(true)}>+ Add New Bus</button>
      </div>

      <div className="grid-container">
        {buses.map(bus => (
          <div key={bus.id} className="bus-card" style={{ borderLeft: "5px solid #10b981" }}>
            <div className="bus-content">
              <h3>{bus.name}</h3>
              <p>📍 {bus.source} ➔ {bus.destination}</p>
              <p>⏰ {bus.time}</p>
              <p>💰 ₹{bus.fare}</p>
              <p>🚌 {bus.type}</p>
            </div>
            <button
              onClick={() => handleDelete(bus.id)}
              style={{
                marginTop: "10px",
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Delete Bus
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Add New Bus</h3>
            <form onSubmit={handleAddBus}>
              <div className="form-group">
                <label>Bus Name</label>
                <input type="text" required value={newBus.name} onChange={e => setNewBus({ ...newBus, name: e.target.value })} />
              </div>
              <div className="form-group" style={{ display: "flex", gap: "10px" }}>
                <div style={{ flex: 1 }}>
                  <label>Source</label>
                  <input type="text" required value={newBus.source} onChange={e => setNewBus({ ...newBus, source: e.target.value })} />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Destination</label>
                  <input type="text" required value={newBus.destination} onChange={e => setNewBus({ ...newBus, destination: e.target.value })} />
                </div>
              </div>
              <div className="form-group" style={{ display: "flex", gap: "10px" }}>
                <div style={{ flex: 1 }}>
                  <label>Time</label>
                  <input type="text" placeholder="e.g. 10:00 PM" required value={newBus.time} onChange={e => setNewBus({ ...newBus, time: e.target.value })} />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Fare</label>
                  <input type="number" required value={newBus.fare} onChange={e => setNewBus({ ...newBus, fare: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Type</label>
                <select value={newBus.type} onChange={e => setNewBus({ ...newBus, type: e.target.value })}>
                  <option>AC Sleeper</option>
                  <option>Non-AC Sleeper</option>
                  <option>AC Seater</option>
                  <option>Non-AC Seater</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Bus</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
