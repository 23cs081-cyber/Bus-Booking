import React, { useState } from "react";
import BookingForm from "../components/BookingForm";
import { addBooking } from "../services/bookingService";

const SeatSelection = ({ selectedBusId }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingDate, setBookingDate] = useState("2026-02-03"); // Example date

  const handleBookingSubmit = async (data) => {
    const bookingData = {
      busId: selectedBusId,   // from parent page or route param
      name: data.name,
      email: data.email,
      seats: selectedSeats,
      date: bookingDate,
    };

    try {
      await addBooking(bookingData);
      alert("Booking successful!");
    } catch (error) {
      console.error(error);
      alert("Booking failed!");
    }
  };

  return (
    <div>
      <BookingForm selectedSeats={selectedSeats} onSubmit={handleBookingSubmit} />
    </div>
  );
};

export default SeatSelection;
