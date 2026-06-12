import React from "react";
import { useState } from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import DoctorsCard from "../Components/Cards/DoctorsCard";
import { Box, Typography, TextField } from "@mui/material";
import theme from "../theme/theme";
import doctor1 from "../assets/images/doctor1.jpg"
import doctor2 from "../assets/images/doctor2.jpg"
import doctor3 from "../assets/images/doctor3.jpg"
import doctor4 from "../assets/images/doctor4.jpg"

const Doctors = () => {
    const [doctors,setDoctors] = useState([
        {
            id:1,
            photo:doctor1,
            name:'Dr. Alana Ray',
            position:'Chief Dermatologist',
            yearsOfExperience:'15+',
            starRating:'4.9',
            description:'Specializing in cosmetic dermatology and non-invasive rejuvenation techniques with over 15 years of experience.'
        },
        {
            id:2,
            photo:doctor3,
            name:'Dr. James Chen',
            position:'Pediatric Dermatology',
            yearsOfExperience:'5',
            starRating:'3.9',
            description:'Dedicated to treating skin conditions in children and adolescents with a gentle, family-focused approach.',
        },
        {
            id:3,
            photo:doctor2,
            name:'Dr. Sarah Miller',
            position:'Mohs Surgeon',
            yearsOfExperience:'10',
            starRating:'4.8',
            description:'Expert in skin cancer treatment and reconstructive surgery, ensuring the best medical and cosmetic outcomes.',
        },
        {
            id:4,
            photo:doctor4,
            name:'Dr. Mark Sloan',
            position:'Mohs Surgeon',
            yearsOfExperience:'10',
            starRating:'4.8',
            description:'Expert in skin cancer treatment and reconstructive surgery, ensuring the best medical and cosmetic outcomes.',
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredDoctors = doctors.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.position.toLowerCase().includes(searchTerm.toLowerCase()) 
    );
    
    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5,mx:5}}>
            <Box sx={{display:'flex',alignItems:'top',justifyContent:'space-between',mb:1}}>
            <Box>
            <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                Meet Our Experts
            </Typography>
            <Box sx={{py:2,display:'flex',justifyContent:'space-between'}}>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    Our board-certified dermatologists are dedicated to providing the highest standard of care with a personal touch.
                </Typography>
            </Box>
            </Box>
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
            <DoctorsCard filteredDoctors={filteredDoctors}/>
        </Box>
        </>
    )
};

export default Doctors;