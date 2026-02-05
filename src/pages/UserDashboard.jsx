import { AuthContext } from "../context/AuthContext";
import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import { useToast } from "../context/ToastContext";
import { deleteBooking } from "../services/bookingService";
import "./UserDashboard.css";

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings");
        const allBookings = res.data;

        // Filter bookings by user email
        const userBookings = allBookings.filter(b => b.email === user.email);

        const busRes = await api.get("/buses");
        const buses = busRes.data;

        const enhancedBookings = userBookings.map(booking => {
          const bus = buses.find(b => b.id.toString() === booking.busId.toString()) || {};
          return {
            ...booking,
            busName: bus.name || "Unknown Bus",
            source: bus.source || "Unknown",
            destination: bus.destination || "Unknown",
            busTime: bus.time || "N/A",
            date: booking.date || "2026-02-10",
            status: "Confirmed"
          };
        });

        setBookings(enhancedBookings.reverse());
        setLoading(false);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handleCancel = async (id, busTime, bookingDate) => {
    const now = new Date();
    // Simple time check: 2026-02-05T11:23:15
    // busTime is "06:30 AM", bookingDate is "2026-02-10"

    const [time, modifier] = busTime.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = parseInt(hours, 10) + 12;

    const departureDate = new Date(`${bookingDate}T${hours}:${minutes}:00`);
    const diffHours = (departureDate - now) / (1000 * 60 * 60);

    if (diffHours < 2) {
      showToast("Cannot cancel within 2 hours of departure!", "error");
      return;
    }

    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await deleteBooking(id);
        setBookings(bookings.filter(b => b.id !== id));
        showToast("Booking cancelled successfully", "success");
      } catch (err) {
        showToast("Failed to cancel booking", "error");
      }
    }
  };

  const handleDownload = (booking) => {
    const ticketContent = `
      ==============================
      SAK BUS BOOKING TICKET
      ==============================
      Booking ID: #${booking.id}
      Passenger: ${booking.passengers ? booking.passengers.map(p => p.name).join(", ") : booking.name}
      Bus: ${booking.busName}
      Route: ${booking.source} -> ${booking.destination}
      Date: ${booking.date}
      Time: ${booking.busTime}
      Seats: ${booking.seats.join(", ")}
      ==============================
      THANK YOU FOR BOOKING WITH US!
    `;

    const blob = new Blob([ticketContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Ticket_${booking.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Ticket downloaded successfully", "success");
  };

  if (!user) return <div className="dashboard-container">Please login to view dashboard.</div>;
  if (loading) return <div className="dashboard-container">Loading Dashboard...</div>;

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="profile-card">
          <div className="profile-avatar">{user.name ? user.name.charAt(0) : "U"}</div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <div className="profile-details">
            <div className="detail-row">
              <span>📱</span> {user.phone || "+91 XXXXX XXXXX"}
            </div>
            <div className="detail-row">
              <span>🇮🇳</span> India
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        <h2>My Bookings</h2>

        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <div className="booking-header">
                <div className="route-info">
                  <h3>
                    {booking.source} <span className="arrow">➔</span> {booking.destination}
                  </h3>
                  <div className="meta-info">
                    <span>{booking.busName}</span>
                    <span>•</span>
                    <span>{booking.date}</span>
                  </div>
                </div>
                <div className="booking-status">
                  {booking.status}
                </div>
              </div>

              <div className="booking-details">
                <div className="detail-block">
                  <span>Booking ID</span>
                  <strong>#{booking.id}</strong>
                </div>
                <div className="detail-block">
                  <span>Departure</span>
                  <strong>{booking.busTime}</strong>
                </div>
                <div className="detail-block">
                  <span>Seats</span>
                  <strong>{booking.seats.join(", ")}</strong>
                </div>
                <div className="detail-block">
                  <span>Passengers</span>
                  <strong>
                    {booking.passengers && booking.passengers.length > 0
                      ? booking.passengers.map((p) => p.name).join(", ")
                      : booking.name}
                  </strong>
                </div>
              </div>

              <div className="booking-actions">
                <button
                  className="btn-outline"
                  onClick={() => handleDownload(booking)}
                >
                  Download Ticket
                </button>
                <button
                  className="btn-outline btn-cancel"
                  onClick={() => handleCancel(booking.id, booking.busTime, booking.date)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
