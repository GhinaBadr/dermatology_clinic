import React from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import ContactCard from "../Components/Cards/ContactCard";
import MapCard from "../Components/Cards/MapCard";
import BookAppointmentCard from "../Components/Cards/BookAppointmentCard";
import { Box } from "@mui/material";

const Contact = () => {
    return(
        <>
        <PatientNavBar/>
        <Box sx={{mx:5,my:5,display:'flex',justifyContent:'space-evenly',gap:5}}>
            <ContactCard/>
            <MapCard/> 
        </Box>
        </>
    );
};

export default Contact;