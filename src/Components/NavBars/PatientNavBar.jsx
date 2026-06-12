import React from "react";
import { useNavigate } from "react-router-dom";
import { Button,AppBar,Box,Toolbar,Typography } from "@mui/material";
import appLogo from '../../assets/images/logo.png'
import theme from "../../theme/theme";

const PatientNavBar = () => {
    const navigate = useNavigate();

    const HandleGoToServices = () => {
      navigate('/Services')
    };

    const HandleGoToDoctors = () => {
      navigate('/Doctors')
    };

    const HandleGoToTestimonials = () => {
      navigate('/Testimonials')
    };

    const HandleGoToContact = () => {
      navigate('/Contact')
    };

    const HandleGoToNews = () =>{
      navigate('/News')
    };

    const HandleGoToOffers = () =>{
      navigate('/Offers')
    };

    const HandleGoToBookAppointment = () =>{
      navigate('/BookAppointment')
    };
    const HandleGoToLanding = () =>{
      navigate('/')
    };
    return (
        <Box sx={{ flexGrow: 1,p:3}} position="static">
          <AppBar position="static" sx={{backgroundColor:"#FFFFFF",borderRadius:"40px"}}>
            <Toolbar variant="dense" bgcolor="GrayText" sx={{display:'flex',justifyContent:"space-between"}}>
              <Box 
              component="img"
              src={appLogo}
              onClick={HandleGoToLanding}
              alt="App Logo"
              sx={{height: 80, width: 80,borderRadius:"40px",cursor:"pointer"}}/>
              <Box sx={{display:'flex',gap:5}}>
              <Typography onClick={HandleGoToServices} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500',cursor:"pointer"}}>
                Services
              </Typography>
              <Typography onClick={HandleGoToDoctors} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500',cursor:"pointer"}} >
                Doctors
              </Typography>
              <Typography onClick={HandleGoToTestimonials} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500',cursor:"pointer"}} >
                Testimonials
              </Typography>
              <Typography onClick={HandleGoToContact} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500',cursor:"pointer"}} >
                Contact
              </Typography>
              <Typography onClick={HandleGoToNews} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500',cursor:"pointer"}} >
                News
              </Typography>
               <Typography onClick={HandleGoToOffers} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500',cursor:"pointer"}} >
                Offers
              </Typography>
              </Box>
              <Button 
              onClick={HandleGoToBookAppointment}
              sx={{backgroundColor: theme.palette.primary.main,
              color:'white',
              borderRadius: '20px',
              px:2,
              boxShadow:'0 4px 12px rgb(253, 206, 149)',
              "&:hover":{
                scale:1.1,
                boxShadow:'0 8px 24px rgb(254, 202, 138)',
                backgroundColor: theme.palette.primary.main,
              }
              }}>
                Book Now
              </Button>
            </Toolbar>
          </AppBar>
        </Box>
    );
};

export default PatientNavBar;