import React, { useState } from "react";
import { Grid, Button } from "@mui/material";

const SeatMap = ({ totalSeats = 40, bookedSeats = [], onSelect }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;
    const updatedSeats = selectedSeats.includes(seatNumber)
      ? selectedSeats.filter((s) => s !== seatNumber)
      : [...selectedSeats, seatNumber];
    setSelectedSeats(updatedSeats);
    onSelect(updatedSeats);
  };

  return (
    <Grid container spacing={1}>
      {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seat) => {
        const isBooked = bookedSeats.includes(seat);
        const isSelected = selectedSeats.includes(seat);
        return (
          <Grid item xs={2} key={seat}>
            <Button
              variant="contained"
              color={isBooked ? "error" : isSelected ? "secondary" : "primary"}
              disabled={isBooked}
              onClick={() => toggleSeat(seat)}
              sx={{ width: "100%" }}
            >
              {seat}
            </Button>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default SeatMap;
