import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import ServicesCard from "../Components/Cards/ServicesCard";
import DoctorsCard from "../Components/Cards/DoctorsCard";
import PatientCard from "../Components/Cards/PatientCard";
import ContactCard from "../Components/Cards/ContactCard";
import MapCard from "../Components/Cards/MapCard";
import BookAppointmentCard from "../Components/Cards/BookAppointmentCard";
import { Box, Button, Typography,Stack,Avatar, Dialog, DialogTitle } from "@mui/material";
import landing from "../assets/images/landing2.jpg";
import avatar1 from "../assets/images/avatar3 (2).jpg";
import avatar2 from "../assets/images/avatar2.jpg";
import avatar3 from "../assets/images/avatar2 (1).jpg";
import StarsRoundedIcon from '@mui/icons-material/StarsRounded';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import ArrowCircleLeftOutlinedIcon from '@mui/icons-material/ArrowCircleLeftOutlined';
import ArrowCircleRightOutlinedIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import theme from "../theme/theme";
import applogo from "../assets/images/logo.png";
import doctor1 from "../assets/images/doctor1.jpg";
import doctor2 from "../assets/images/doctor2.jpg";
import doctor3 from "../assets/images/doctor3.jpg";
import doctor4 from "../assets/images/doctor4.jpg";
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';

const LandingPage = () => {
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
    
    const filteredDoctors = doctors;

    const navigate = useNavigate();

    const HandleGoToLogin_Register = () =>{
        navigate('/Login_Register');
    };

    const HandleGoToDoctors = () => {
      navigate('/Doctors')
    };

    const [openDialog, setOpenDialog] = useState(false);
    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    return(
    <>
    <PatientNavBar/>
    <Box sx={{display:"flex",justifyContent:'space-around',my:5}}>
        <Box sx={{width:'35%'}}>
            <Typography 
            variant="h2"
            component="div"
            sx={{fontWeight:'900',textAlign:'left',color:theme.palette.primary.main,mb:2,}}>
                Reveal Your Natural Glow
            </Typography>
            <Typography sx={{textAlign:'left'}}>
                Advanced dermatology meets personalized care. We combine medical expertise with aesthetic precision to help your skin look its best.
            </Typography>
            <Box sx={{display:'flex',gap:5,mt:4}}>
                <Button 
                onClick={HandleGoToLogin_Register}
                size="large"
                variant="contained"
                sx={{backgroundColor: theme.palette.primary.main,
                px:5,
                borderRadius: '20px',
                fontWeight:'900',
                boxShadow:'0 4px 12px rgb(253, 206, 149)',
                "&:hover":{
                  scale:1.1,
                  boxShadow:'0 8px 24px rgb(254, 202, 138)',}
                }}>
                    Login
                </Button>
                <Button
                onClick={HandleGoToLogin_Register}
                size="large"
                variant="outlined"
                sx={{color: theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                px:5,
                borderRadius: '20px',
                fontWeight:'900',
                boxShadow:'0 4px 12px rgb(253, 206, 149)',
                "&:hover":{
                  scale:1.1,
                  boxShadow:'0 8px 24px rgb(254, 202, 138)',}
                }}>
                    Register
                </Button>
            </Box>
            <Box sx={{display:'flex',alignItems:'center',gap:3,mt:3}}>
            <Stack direction="row" spacing={-2}>
                <Avatar alt="Remy Sharp" src={avatar1}/>
                <Avatar alt="Remy Sharp" src={avatar3}/>
                <Avatar alt="Remy Sharp" src={avatar2}/>
            </Stack>
            <Typography sx={{fontSize:'14px'}}>
                Trusted by 2,000+ patients
            </Typography>
            </Box>
        </Box>
        <Box sx={{width:'45%', 
            display:'flex',
            flexDirection:'column',
            gap:3}}>
            <Button onClick={handleOpenDialog}
              sx={{backgroundColor: theme.palette.primary.main,
              color:'white',
              borderRadius: '20px',
              px:2,
              textAlign:'left',
              boxShadow:'0 4px 12px rgb(253, 206, 149)',
              display:'flex',
              alignItems:'center',
              gap:2,
              "&:hover":{
                scale:1.1,
                boxShadow:'0 8px 24px rgb(254, 202, 138)',
                backgroundColor: theme.palette.primary.main,}}}>
                    <FaceRetouchingNaturalOutlinedIcon sx={{fontSize:'30px'}}/>
                    {/* Advanced tools to help you care for your skin.  */}
                    Skin Type Analyzer && Personalized Routine Finder
            </Button>
            <Box
            component="img"
            src={landing}
            sx={{width:'100%',borderRadius:'50px',rotate:'1.5deg',"&:hover":{rotate:'0deg'}}}/>
        </Box>
    </Box>
    <Box sx={{my:10}}>
        <Box>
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
    </Box>
    <Box sx={{mx:5}}>
        <Box>
            <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                Meet Our Experts
            </Typography>
            <Box sx={{py:2,display:'flex',justifyContent:'space-between'}}>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    Our board-certified dermatologists are dedicated to providing the highest standard of care with a personal touch.
                </Typography>
                <Button 
                onClick={HandleGoToDoctors}
                variant="text" 
                sx={{color:'black',
                    alignItems:'center',
                    fontWeight:'700',
                    "&:hover":{color:theme.palette.primary.main}
                }}>
                    See All Doctors
                    <ArrowRightAltIcon/>
                </Button>
            </Box>
        </Box>
        <DoctorsCard limit={3} filteredDoctors={filteredDoctors}/>
    </Box>
    <Box sx={{mx:5,my:15}}>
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
    <Box sx={{mx:5,display:'flex',justifyContent:'space-evenly',gap:3}}> 
        <ContactCard/>
        <MapCard/>
    </Box>
    <Box sx={{mt:15,p:3,boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',}}>
        <Box sx={{display:'flex',gap:5,alignItems:'center',justifyContent:'center'}}>
            <Box 
            component="img"
            src={applogo}
            alt="App Logo"
            sx={{height: 80, width: 80,}}/>
            <Typography sx={{color:theme.palette.primary.main,fontWeight:800}}>
                Health And Beauty Clinc
            </Typography>
        </Box>
        <Typography sx={{color:'GrayText',fontSize:'12px',textAlign:'center'}}>
            © 2025 Health And Beauty Clinc. All rights reserved.
        </Typography>
    </Box>
    {/* Dialog */}
    <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{px:2,color:theme.palette.primary.main, fontWeight:'blod'}}>
            Advanced tools to help you care for your skin
        </DialogTitle>
        <Typography sx={{px:2, fontWeight:'blod'}}>
            Tools to help you determine your skin type and choose a suitable routine for it, please login first.
        </Typography>
        <Box sx={{display:'flex',gap:5,justifyContent:'center',my:3}}>
                <Button 
                onClick={HandleGoToLogin_Register}
                size="large"
                variant="contained"
                sx={{backgroundColor: theme.palette.primary.main,
                px:5,
                borderRadius: '20px',
                fontWeight:'900',
                boxShadow:'0 4px 12px rgb(253, 206, 149)',
                "&:hover":{
                  scale:1.1,
                  boxShadow:'0 8px 24px rgb(254, 202, 138)',}
                }}>
                    Login
                </Button>
                <Button
                onClick={HandleGoToLogin_Register}
                size="large"
                variant="outlined"
                sx={{color: theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                px:5,
                borderRadius: '20px',
                fontWeight:'900',
                boxShadow:'0 4px 12px rgb(253, 206, 149)',
                "&:hover":{
                  scale:1.1,
                  boxShadow:'0 8px 24px rgb(254, 202, 138)',}
                }}>
                    Register
                </Button>
            </Box>
    </Dialog>
    </>
    );
};

export default LandingPage;