import React from "react";
import { useState } from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import SpecialtiesCard from "../Components/Cards/SpecialtiesCard";
import { Box, Typography, TextField} from "@mui/material";
import specialty1 from "../assets//images/specialty1.jpg";
import theme from "../theme/theme";

const Specialties = () => {
    const [specialties,Specialties] = useState([
        {
            id:1,
            photo:specialty1,
            name:'Rama',
            position : 'Cosmetic Treatments specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'professional Laser Technician from permanent hair reduction to skin texture improvement'
        },
         {
            id:2,
            photo:specialty1,
            name:'Emily',
            position : 'Medical Dermatology specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'Expert in skin analysis and operating state-of-the-art laser technologies for hair removal and skin rejuvenation. '
        },
         {
            id:3,
            photo:specialty1,
            name:'Alexandra',
            position : 'Cancer Screening specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'emily specializes in non-invasive aesthetic solutions tailored to your unique skin type. From permanent hair reduction to skin tightening'
        },
         {
            id:4,
            photo:specialty1,
            name:'Bana',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'Certified Laser Specialist with a strong background in advanced aesthetic treatments.'
        },
         {
            id:5,
            photo:specialty1,
            name:'Nadia',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'Laser Specialist dedicated to providing safe and effective solutions for all skin types. '
        }
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredSpecialties = specialties.filter(specialty =>
        specialty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        specialty.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
        specialty.position.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5,mx:5}}>
            <Box sx={{display:'flex',alignItems:'top',justifyContent:'space-between',mb:1}}>
                <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                    Meet Our Specialties
                </Typography>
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
            <SpecialtiesCard filteredSpecialties={filteredSpecialties}/>
        </Box>
        
        </>
    );
};

export default Specialties;