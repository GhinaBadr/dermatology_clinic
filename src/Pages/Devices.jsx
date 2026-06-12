import React, {useState} from "react";
import { Box, Typography, TextField } from "@mui/material";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import DevicesCard from "../Components/Cards/DevicesCard";
import Candela from "../assets/images/candela.jpg";
import Capella from "../assets/images/capella.jpg";
import Cynosure from "../assets/images/cynsure.jpg";
import GSD from "../assets/images/GSD.jpg";
import HIFU from "../assets/images/HIFU.jpg";
import X_RayImaging from "../assets/images/x-rayimaging.jpg";
import theme from "../theme/theme";

const Devices = () => {
    const [devices,setDevices] = useState([
        {
            id:1,
            name:'Candela',
            image:Candela,
            description:'Candela laser device is top-tier,FDA-approved,dual-wavelength system designed for fast,safe and permanent hair reduction across all skin types.'
        },
        {
            id:2,
            name:'Capella',
            image:Capella,
            description:'Advanced diode laser system primarily used for fast and efficient permanent hair reduction.'
        },
        {
            id:3,
            name:'Cynosure',
            image:Cynosure,
            description:'Leading technology for skin revitalization and treating deep acne scars and pigmentation with Picosure laser.'
        },
        {
            id:4,
            name:'GSD',
            image:GSD,
            description:'Utilizes Intense Pulsed Light to target active acne bacteria and reduce skin inflammation effectively.'
        },
        {
            id:5,
            name:'HIFU',
            image:HIFU,
            description:'High-Intensity Focused Ultrasound for non-surgical face lifting and skin tightening (Anti-aging).'
        },
        {
            id:6,
            name:'X-Ray Imaging',
            image:X_RayImaging,
            description:'pHigh-precision diagnostic imaging used to analyze skin layers and monitor treatment progress for chronic conditions.'
        }
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredDevices = devices.filter(device=>
            device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            device.description.toLowerCase().includes(searchTerm.toLowerCase()) 
    );

    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5,mx:5}}>
            <Box sx={{display:'flex',alignItems:'top',justifyContent:'space-between',mb:1}}>
            <Box>
            <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                Take A Look At Our Modern Devices
            </Typography>
            <Box sx={{py:2,display:'flex',justifyContent:'space-between'}}>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    Our clinc features a range of top-of-the-line equipment to make your experience exceptional.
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
            <DevicesCard filteredDevices={filteredDevices}/>
        </Box>
        </>
    );
};

export default Devices;