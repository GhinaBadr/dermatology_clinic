import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css"; 
import { Box } from "@mui/material";

const MapCard = () => {
  const position = [34.7333, 36.7167]; // [lat, lng]

  return (
    <Box sx={{ 
      height: "350px", 
      width: "100%", 
      borderRadius: "20px", 
      overflow: "hidden", 
      boxShadow: "0 8px 24px rgba(2, 22, 53, 0.25)",
    }}>
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={position}>
          <Popup>Our location in Homs, Syria</Popup>
        </Marker>
      </MapContainer>
    </Box>
  );
};

export default MapCard;
