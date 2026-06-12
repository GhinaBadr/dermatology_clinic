import React from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import ServicesCard from "../Components/Cards/ServicesCard";
import { Box, Typography } from "@mui/material";
import theme from "../theme/theme";
const Services = () => {
    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5}}>
            <Typography variant="p" sx={{fontWeight:'700',backgroundColor:theme.palette.secondary.main,borderRadius:'40px',px:2,py:1,}}>
                Our Expertise
            </Typography>
            <Typography variant="h4" sx={{fontWeight:'800',my:1}}>
                Comprehensive Skin Care
            </Typography>
            <Typography sx={{color:'GrayText'}}>
                From medical treatments to cosmetic enhancements, we offer a full range of dermatological services tailored to your unique needs.
            </Typography>
            <ServicesCard/>
        </Box>
        </>
    );
};

export default Services;