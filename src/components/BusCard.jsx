import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

const BusCard = ({ bus, onDelete }) => {
  return (
    <Card sx={{ margin: 2 }}>
      <CardContent>
        <Typography variant="h6">{bus.name}</Typography>
        <Typography>From: {bus.source} | To: {bus.destination}</Typography>
        <Typography>Time: {bus.time} | Fare: ₹{bus.fare}</Typography>
        {onDelete && <Button color="error" onClick={onDelete}>Delete</Button>}
      </CardContent>
    </Card>
  );
};

export default BusCard;
