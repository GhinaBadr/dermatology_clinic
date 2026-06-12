import React, {useState} from "react";
import { useNavigate } from "react-router";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Box, Typography, Button } from "@mui/material";
import BackgroundImg from "../assets/images/image.webp";
import theme from "../theme/theme";
import DevicesCard from "../Components/Cards/DevicesCard";
import Candela from "../assets/images/candela.jpg";
import Capella from "../assets/images/capella.jpg";
import Cynsure from "../assets/images/cynsure.jpg";
import GSD from "../assets/images/GSD.jpg";
import HIFU from "../assets/images/HIFU.jpg";
import X_RayImaging from "../assets/images/x-rayimaging.jpg";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import SpecialtiesCard from "../Components/Cards/specialtiesCard";
import specialty1 from "../assets//images/specialty1.jpg";
import applogo from "../assets/images/logo.png";
import SkinCareCard from "../Components/Cards/SkinCareCard";
import { styled } from "@mui/material/styles";
import clinic from "../assets/images/clinic.jpg";
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';

const Home = () => {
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
            description:'Candela laser device is top-tier,FDA-approved,dual-wavelength system designed for fast,safe and permanent hair reduction across all skin types.'
        },
        {
            id:3,
            name:'Cynsure',
            image:Cynsure,
            description:'Candela laser device is top-tier,FDA-approved,dual-wavelength system designed for fast,safe and permanent hair reduction across all skin types.'
        },
        {
            id:4,
            name:'GSD',
            image:GSD,
            description:'Candela laser device is top-tier,FDA-approved,dual-wavelength system designed for fast,safe and permanent hair reduction across all skin types.'
        },
        {
            id:5,
            name:'HIFU',
            image:HIFU,
            description:'Candela laser device is top-tier,FDA-approved,dual-wavelength system designed for fast,safe and permanent hair reduction across all skin types.'
        },
        {
            id:6,
            name:'X-Ray Imaging',
            image:X_RayImaging,
            description:'ppppppppppppppppppppppppppppppppppp'
        }
    ]);

    const [specialties,Specialties] = useState([
        {
            id:1,
            photo:specialty1,
            name:'rama',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'professional Laser Technician from permanent hair reduction to skin texture improvement'
        },
         {
            id:2,
            photo:specialty1,
            name:'emily',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'Expert in skin analysis and operating state-of-the-art laser technologies for hair removal and skin rejuvenation. '
        },
         {
            id:3,
            photo:specialty1,
            name:'emily',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'emily specializes in non-invasive aesthetic solutions tailored to your unique skin type. From permanent hair reduction to skin tightening'
        },
         {
            id:4,
            photo:specialty1,
            name:'emily',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'Certified Laser Specialist with a strong background in advanced aesthetic treatments.'
        },
         {
            id:5,
            photo:specialty1,
            name:'emily',
            position : 'Laser Therapy specialty',
            yearsOfExperience:'5+',
            device:'candela',
            description:'Laser Specialist dedicated to providing safe and effective solutions for all skin types. '
        }
    ]);    

    const filteredDevices = devices.slice(0,3);

    const filteredSpecialties = specialties.slice(0,3);

    const navigate = useNavigate();

    const HandleGoToDevices = () => {
      navigate('/Devices')
    };

    const HandleGoToSpecialties = () => {
      navigate('/Specialties')
    };

    const HandleGoToBookAppointment = () =>{
      navigate('/BookAppointment')
    };

    const HandleGoToAppoinments = () => {
      navigate('/PatientAppointments')
    };

    const HandleGoToSettings = () => {
      navigate('/Settings')
    };
    
    const HandleGoToNotification = () => {
      navigate('/Notification')
    };

    const HeroSection = styled(Box)({
        position: "relative",
        height: "420px",
        borderRadius: "32px",
        overflow: "hidden",
        marginBottom: "70px",
        margin:'0px 25px',
        // backgroundImage:"url('https://images.unsplash.com/photo-1579684385127-1ef15d508118')",
        backgroundImage:`url(${clinic})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
    });

    const Overlay = styled(Box)({
        position: "absolute",
        inset: 0,
        background:"linear-gradient(90deg, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.2) 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "60px",
        color: "#fff",
    });

    return(
        <>
        <PatientNavBar/>
        <HeroSection>
          <Overlay>
            <Typography variant="h3" fontWeight="bold" maxWidth="600px" sx={{textAlign:'left'}}>
              Your Health, Our Priority
            </Typography>
            <Typography sx={{ mt: 2, mb: 4, textAlign:'left' }} maxWidth="500px">
              Professional medical and cosmetic care in a safe and modern environment.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={HandleGoToBookAppointment}
              sx={{ width: "220px", borderRadius: "30px",backgroundColor:theme.palette.primary.main,color:"#ffff", fontWeight: "bold" }}
            >
              Book Appointment
            </Button>
            <Typography onClick={HandleGoToAppoinments} 
                sx={{textAlign:'left',
                mt:7,
                display:'flex',
                alignItems:'center',
                gap:1,fontWeight:'600',
                fontSize:'18px',
                "&:hover":{color:theme.palette.primary.main,}}}>
                <EventOutlinedIcon sx={{fontSize:'25px'}}/>
                My Appointments
            </Typography>
            <Typography onClick={HandleGoToSettings}
            sx={{textAlign:'left',
                mt:1,display:'flex',
                alignItems:'center',
                gap:1,
                fontWeight:'600',
                fontSize:'18px',
                "&:hover":{color:theme.palette.primary.main,}}}>
                <SettingsOutlinedIcon sx={{fontSize:'25px'}}/>
                Setting
            </Typography>
            <Typography onClick={HandleGoToNotification}
            sx={{textAlign:'left',
                mt:1,display:'flex',
                alignItems:'center',
                gap:1,
                fontWeight:'600',
                fontSize:'18px',
                "&:hover":{color:theme.palette.primary.main,}}}>
                <NotificationsNoneOutlinedIcon sx={{fontSize:'25px'}}/>
                Notifications
            </Typography>
          </Overlay>
        </HeroSection>
        <Box sx={{my:10,mx:5}}>
            <Box sx={{my:5}}>
                <Typography variant="p" sx={{fontWeight:'700',backgroundColor:theme.palette.secondary.main,borderRadius:'40px',px:2,py:1,}}>
                    Our Expertise
                </Typography>
                <Typography variant="h4" sx={{fontWeight:'800',my:1}}>
                    let your skin glow with our features
                 </Typography>
            </Box>
            <SkinCareCard/>
        </Box>
        <Box sx={{my:15,mx:5}}>
            <Box>
            <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                Take A Look At Our Modern Devices
            </Typography>
            <Box sx={{py:2,display:'flex',justifyContent:'space-between'}}>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    Our clinc features a range of top-of-the-line equipment to make your experience exceptional.
                </Typography>
                <Button 
                onClick={HandleGoToDevices}
                variant="text" 
                sx={{color:'black',
                    alignItems:'center',
                    fontWeight:'700',
                    "&:hover":{color:theme.palette.primary.main}
                }}>
                    See All Devices
                    <ArrowRightAltIcon/>
                </Button>
            </Box>
        </Box>
            <DevicesCard filteredDevices={filteredDevices}/>
        </Box>
        <Box sx={{my:15,mx:5}}>
            <Box>
            <Typography variant="h4" sx={{textAlign:'left',fontWeight:'800'}}>
                Meet Our Specialties
            </Typography>
            <Box sx={{py:2,display:'flex',justifyContent:'space-between'}}>
                <Typography sx={{textAlign:'left',color:'GrayText'}}>
                    Our board-certified Specialties are dedicated to providing the highest standard of care with a personal touch.
                </Typography>
                <Button 
                onClick={HandleGoToSpecialties}
                variant="text" 
                sx={{color:'black',
                    alignItems:'center',
                    fontWeight:'700',
                    "&:hover":{color:theme.palette.primary.main}
                }}>
                    See All Specialties
                    <ArrowRightAltIcon/>
                </Button>
            </Box>
        </Box>
            <SpecialtiesCard filteredSpecialties={filteredSpecialties}/>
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
        </>
    )
};

export default Home;