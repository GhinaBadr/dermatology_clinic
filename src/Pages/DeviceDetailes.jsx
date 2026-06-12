import React, {useState} from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import Candela from "../assets/images/candela.jpg";
import Capella from "../assets/images/capella.jpg";
import Cynosure from "../assets/images/cynsure.jpg";
import GSD from "../assets/images/GSD.jpg";
import HIFU from "../assets/images/HIFU.jpg";
import X_RayImaging from "../assets/images/x-rayimaging.jpg";
import specialty1 from "../assets//images/specialty1.jpg";
import { Box, Button, TextField, Typography, Dialog, DialogTitle, MenuItem } from "@mui/material";
import theme from "../theme/theme";
import SpecialtiesCard from "../Components/Cards/specialtiesCard";

const DeviceDetailes = () => {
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

    const { id } = useParams();
    
    const navigate = useNavigate();
    
    const device = devices.find((device) => device.id === parseInt(id));

    const deviceSpecialties = specialties.filter(specialty =>
        specialty.device.toLocaleLowerCase().includes(device.name.toLocaleLowerCase())
    );

    return(
        <>
        <PatientNavBar/>
        <Box sx={{display:'flex',justifyContent:'space-between',my:2,mx:10}}>
            <Box sx={{width:'50%'}}>
                <Typography sx={{textAlign:'left',color:theme.palette.primary.main}}>
                    Advanced Treatment
                </Typography>
                <Typography variant="h3"
                sx={{fontWeight:'900',textAlign:'left',my:3}}>
                    {device.name}
                </Typography>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    {device.description}
                </Typography>
            </Box>
            <Box sx={{width:'35%'}}>
                <Box
                component="img"
                src={device.image}
                sx={{width:'150',height:'150',borderRadius:'50px',rotate:'1.5deg',"&:hover":{rotate:'0deg'}}}/>
            </Box>
        </Box>
        <Box sx={{mx:10}}>
            <Typography variant="h4" sx={{textAlign:'center',fontWeight:'800',textAlign:'left'}}>
                Meet {device.name} Specialties
            </Typography>
            <SpecialtiesCard filteredSpecialties={deviceSpecialties} />
            
        </Box>
        </>
    )
};

export default DeviceDetailes;