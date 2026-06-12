import React,{useState} from "react";
import { useParams } from "react-router-dom";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import { Box, Typography } from "@mui/material";
import theme from "../theme/theme";
import SpecialtiesCard from "../Components/Cards/specialtiesCard";
import LaserTherapy from "../assets/images/Laser1.jpg";
import MedicalDermatology from "../assets/images/Acne.webp";
import CosmeticTreatments from "../assets/images/NEW2.jpg";
import CancerScreening from "../assets/images/CancerScreening.jpg";
import specialty1 from "../assets//images/specialty1.jpg";
import DevicesCard from "../Components/Cards/DevicesCard";
import Candela from "../assets/images/candela.jpg";
import Capella from "../assets/images/capella.jpg";
import Cynosure from "../assets/images/cynsure.jpg";
import GSD from "../assets/images/GSD.jpg";
import HIFU from "../assets/images/HIFU.jpg";
import X_RayImaging from "../assets/images/x-rayimaging.jpg";

const ServiceDetailes = () => {
    const [services,setServices] = useState([
        {  
            id:1,
            icon:<MedicalServicesOutlinedIcon sx={{color:'white'}}/>,
            image:MedicalDermatology,
            title:'Medical Dermatology',
            content:'Diagnosis and treatment of skin conditions like acne, eczema, and psoriasis with modern techniques.',
            suitableDevices:['Candela','Cynosure','GSD'],
        },
        {
            id:2,
            icon:<FaceRetouchingNaturalOutlinedIcon sx={{color:'white'}}/>,
            image:CosmeticTreatments,
            title:'Cosmetic Treatments',
            content:'Botox, fillers, and advanced chemical peels to rejuvenate your appearance naturally.',
            suitableDevices:['HIFU','Cynosure','GSD'],
        },
        {
            id:3,
            icon:<FlashOnOutlinedIcon sx={{color:'white'}}/>,
            image:LaserTherapy,
            title:'Laser Therapy',
            content:'State-of-the-art laser solutions for scarring, hair removal, and pigmentation correction.',
            suitableDevices:['Candela','Cynosure','Capella'],
        },
        {
            id:4,
            icon:<LocalHospitalOutlinedIcon sx={{color:'white'}}/>,
            image:CancerScreening,
            title:'Cancer Screening',
            content:'Early detection and comprehensive prevention services for long-term skin health.',
            suitableDevices:[],
        },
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
        },
        ]);

    const { id } = useParams();

    const service = services.find((service) => service.id === parseInt(id));

    const serviceSpecialties = specialties.filter(specialty =>
        specialty.position.toLocaleLowerCase().includes(service.title.toLocaleLowerCase())
    );

    const filteredSpecialties = serviceSpecialties.slice(0,4);

    const filteredDevices = devices.filter(device => 
        service.suitableDevices.includes(device.name)
    );

    return(
        <>
        <PatientNavBar/>
        <Box sx={{display:'flex',justifyContent:'space-between',my:10,mx:10}}>
            <Box sx={{width:'50%'}}>
                <Typography sx={{textAlign:'left',color:theme.palette.primary.main}}>
                    Advanced Treatment
                </Typography>
                <Typography variant="h3"
                sx={{fontWeight:'900',textAlign:'left',my:3}}>
                    {service.title}
                </Typography>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    {service.content}
                </Typography>
            </Box>
            <Box sx={{width:'35%'}}>
                <Box
                component="img"
                src={service.image}
                sx={{width:'100%',borderRadius:'50px',rotate:'1.5deg',"&:hover":{rotate:'0deg'}}}/>
            </Box>
        </Box>
        <Box sx={{my:10}}>
            <Typography variant="h4" sx={{textAlign:'center',fontWeight:'800'}}>
                Meet {service.title} Specialties
            </Typography>
            <Typography sx={{color:'GrayText'}}>
                Our board-certified Specialties are dedicated to providing the highest standard of care with a personal touch.
            </Typography>
            <SpecialtiesCard filteredSpecialties={filteredSpecialties} />
        </Box>
        <Box sx={{my:10}}>
            <Typography variant="h4" sx={{textAlign:'center',fontWeight:'800'}}>
                Our clink provides you modern devices for {service.title}
            </Typography>
            <DevicesCard filteredDevices={filteredDevices} />
        </Box>
        </>
    );
};

export default ServiceDetailes;