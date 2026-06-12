import React, { useState } from "react";
import { useNavigate } from "react-router";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Box, Button, TextField } from "@mui/material";
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import theme from "../theme/theme";
import InstructionsCard from "../Components/Cards/InstructionsCard";
import instruction1 from '../assets/images/instruction.jpg';

const Instructions = () => {
    const [instructions, setInstructions] = useState([
        {
            id:1,
            title:'Before Your Laser Session Avoid sun exposure',
            content:'Avoid direct sun exposure and tanning beds for at least 2 weeks before your session.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:2,
            title:'Before Your Laser Session Stop using certain products',
            content:'Stop using exfoliants or active skin treatments (like Retin-A or AHAs) several days before your appointment.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:3,
            title:'Before Your Laser Session Avoid self-tanners',
            content:'Do not use self-tanning creams or sprays for 2 weeks prior to your treatment.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:4,
            title:'Before Your Laser Session No plucking or waxing',
            content:'Do not pluck, wax, or use electrolysis for at least 4 weeks before treatment. The root must be present for the laser to work.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:5,
            title:'Before Your Laser Session Shave the area',
            content:' Shave the treatment area 24 to 48 hours before your appointment. This helps the laser target the hair follicle directly.',
            date:'4 hours ago',
            image:instruction1,
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredInstructions = instructions.filter(instruction =>
        instruction.title.toLowerCase().includes(searchTerm.toLowerCase())  ||
        instruction.content.toLowerCase().includes(searchTerm.toLowerCase())   
    );

    const navigate = useNavigate();

    const HandleGoToNews = () => {
      navigate('/News')
    };
    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5,mx:5}}>
            <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <Button onClick={HandleGoToNews} sx={{color:theme.palette.primary.main}}>
                    <ArrowBackOutlinedIcon sx={{color:theme.palette.primary.main,}}/>
                    Back to news 
                </Button>
                <TextField 
                size="small"
                label="Search"
                variant="outlined"
                value={searchTerm}
                onChange={handleSearchChange}
                sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
            </Box>
            <InstructionsCard filteredInstructions={filteredInstructions}/>
        </Box>
        </>
    );
};

export default Instructions;