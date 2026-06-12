import React, {useState} from "react";
import { Box, Button, Typography } from "@mui/material";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import theme from "../theme/theme";
import DoctorsCard from "../Components/Cards/DoctorsCard";
import SpecialtiesCard from "../Components/Cards/specialtiesCard";
import specialty1 from "../assets//images/specialty1.jpg";
import doctor1 from "../assets/images/doctor1.jpg";
import doctor2 from "../assets/images/doctor2.jpg";
import doctor3 from "../assets/images/doctor3.jpg";
import doctor4 from "../assets/images/doctor4.jpg";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { useNavigate } from "react-router";

const BookAppointment = () => {
    const [specialties,setSpecialties] = useState([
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

    const filteredSpecialties = specialties.slice(0,3);

    const filteredDoctors = doctors.slice(0,3);

    const navigate = useNavigate();
    
    const HandleGoToSpecialties = () =>{
            navigate('/Specialties');
    };
    
    const HandleGoToDoctors = () => {
          navigate('/Doctors')
    };

    return(
        <>
        <PatientNavBar/>
        <Box sx={{m:5}}>
            <Box sx={{display:'flex'}}>
                <Typography variant="h3" component="div"
                sx={{fontWeight:'900',textAlign:'left',mb:2,color:'#141111ff'}}>
                    Expert Skin Care,
                </Typography>
                <Typography variant="h3" component="div"
                sx={{fontWeight:'900',textAlign:'left',color:theme.palette.primary.main,mb:2,}}>
                    Tailored to You
                </Typography> 
            </Box>
            <Typography sx={{color:'GrayText',textAlign:'left'}}>
                    Our board-certified dermatologists are here to help you achieve healthy, radiant skin. From medical treatments to cosmetic enhancements, we provide personalized care.
            </Typography>
            <Typography variant="h4" 
            sx={{textAlign:'left', mt:5, fontWeight:'540'}}>
                To book an appointment choose a doctor or specialty
            </Typography>
            <Box sx={{my:3}}>
                <Box sx={{display:'flex', justifyContent:'space-between',alignItems:'center'}}>
                    <Typography variant="h6"  sx={{textAlign:'left', fontWeight:'500'}}>
                        Our  specialties :
                    </Typography>
                    <Button sx={{color:'black'}} onClick={HandleGoToSpecialties}>
                        see all specialties
                        <ArrowRightAltIcon/>
                    </Button>
                </Box>
                <SpecialtiesCard filteredSpecialties={filteredSpecialties} />
            </Box>
            <Box sx={{my:3}}>
                <Box sx={{display:'flex', justifyContent:'space-between',alignItems:'center'}}>
                    <Typography variant="h6"  sx={{textAlign:'left', fontWeight:'500'}}>
                        Our  doctors :
                    </Typography>
                    <Button sx={{color:'black'}} onClick={HandleGoToDoctors}>
                        see all doctors
                        <ArrowRightAltIcon/>
                    </Button>
                </Box>
                <DoctorsCard filteredDoctors={filteredDoctors} />
            </Box>
        </Box>
        </>
    );
};

export default BookAppointment;