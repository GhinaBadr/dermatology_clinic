import React, { useState } from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Box,TextField, Typography } from "@mui/material";
import OffersCard from "../Components/Cards/OffersCard";
import offer1 from '../assets/images/offer4.jpg';
import offer2 from '../assets/images/offer3.jpg';
import offer3 from '../assets/images/offer2.jpg';
import offer4 from '../assets/images/offer1.jpg';
import offer5 from '../assets/images/offer5.jpg';
import offer6 from '../assets/images/offer6.jpg';
import theme from "../theme/theme";

const Offers = () => {
    const [offers,setOffers] = useState([
        {
            id:1,
            image:offer1,
            title:'offer 1',
            description:'A special offer on facial cleansing sessions.',
            duration:'1-9-2026 to 7-9-2026',
            discount:'50%',
        },
        {
            id:2,
            image:offer2,
            title: 'offer 2',
            description:'A great offer on lip filler offer, you should not miss.',
            duration:'1-9-2026 to 10-9-2026',
            discount:'30%',
        },
        {
            id:3,
            image:offer3,
            title:'offer 3',
            description:"Restore your skin's radiance with our amazing skin peeling offer.",
            duration:'5-9-2026 to 10-9-2026',
            discount:'70%',
        },
        {
            id:4,
            image:offer4,
            title:'offer 4',
            description:'Full body laser hair removal offer',
            duration:'4-9-2026 to 18-9-2026',
            discount:'35%',
        },
        {
            id:5,
            image:offer5,
            title:'offer 5',
            description:'Unmissable offer on fillers and botox.',
            duration:'10-9-2026 to 15-9-2026',
            discount:'40%',
        },
        {
            id:6,
            image:offer6,
            title: 'offer 6',
            description:'Say goodbye to wrinkles with our botox offer.',
            duration:'10-9-2026 to 15-9-2026',
            discount:'60%',
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredOffers = offers.filter(offer =>
        offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchTerm.toLowerCase())  ||
        offer.duration.toLowerCase().includes(searchTerm.toLowerCase())  ||
        offer.discount.toLowerCase().includes(searchTerm.toLowerCase())  
    );
    
    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5,mx:5}}>
            <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <Typography variant="h6" sx={{textAlign:'left',fontWeight:'600'}}>
                    Follow us for the best offers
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
            <OffersCard filteredOffers={filteredOffers}/>
        </Box>
        </>
    );
};

export default Offers;