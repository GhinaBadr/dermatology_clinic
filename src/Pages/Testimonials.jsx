import React from "react";
import { Box, Typography } from "@mui/material";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import PatientCard from "../Components/Cards/PatientCard";
import ArrowCircleLeftOutlinedIcon from '@mui/icons-material/ArrowCircleLeftOutlined';
import ArrowCircleRightOutlinedIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import theme from "../theme/theme";

const Testimonials = () => {
    return(
        <>
        <PatientNavBar/>
        <Box sx={{mx:5,my:5}}>
            <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                    Patient Stories
                </Typography>
                <Box>
                    <ArrowCircleLeftOutlinedIcon sx={{fontSize:'40px',color:theme.palette.primary.main,"&:hover":{color:theme.palette.secondary.main2}}}/>
                    <ArrowCircleRightOutlinedIcon sx={{fontSize:'40px',color:theme.palette.primary.main,"&:hover":{color:theme.palette.secondary.main2}}}/>
                </Box>
            </Box>
            <PatientCard/>
       </Box>
        </>
    );
};

export default Testimonials;