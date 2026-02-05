import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        textAlign: "center",
        padding: 2,
        backgroundColor: "#1976d2",
        color: "white",
        marginTop: "auto",
      }}
    >
      <Typography variant="body2">
        &copy; {new Date().getFullYear()} Sak Bus Booking. All Rights Reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
