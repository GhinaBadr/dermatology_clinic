import React from "react";
import { useNavigate } from "react-router-dom";
import { Button,AppBar,Box,Toolbar,Typography } from "@mui/material";
import appLogo from '../../assets/images/logo.jpg';
import theme from "../../theme/theme";

const LandingNavBar = () => {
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

    const HandleGoToBookAppointment = () =>{
      navigate('/BookAppointment')
    };
    
    return (
        <Box sx={{ flexGrow: 1,p:3}} position="static">
          <AppBar position="static" sx={{backgroundColor:"#F8FAFC",borderRadius:"40px"}}>
            <Toolbar variant="dense" bgcolor="GrayText" sx={{display:'flex',justifyContent:"space-between"}}>
              <Box 
              component="img"
              src={appLogo}
              alt="App Logo"
              sx={{height: 80, width: 80,borderRadius:"40px"}}/>
              <Box sx={{display:'flex',gap:5}}>
              <Typography onClick={HandleGoToServices} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500'}}>
                Services
              </Typography>
              <Typography onClick={HandleGoToDoctors} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500'}} >
                Doctors
              </Typography>
              <Typography onClick={HandleGoToTestimonials} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500'}} >
                Testimonials
              </Typography>
              <Typography onClick={HandleGoToContact} color={theme.palette.primary.main} component="div" sx={{fontSize:'18px',fontWeight:'500'}} >
                Contact
              </Typography>
              </Box>
              <Button 
              onClick={HandleGoToBookAppointment}
              sx={{backgroundColor: theme.palette.primary.main,
              color:'white',
              borderRadius: '20px',
              px:2,
              boxShadow:'0 4px 12px rgba(13, 71, 161, 0.20)',
              "&:hover":{
                scale:1.1,
                boxShadow:'0 8px 24px rgba(13, 71, 161, 0.25)',
                backgroundColor:'#04347cff',
              }
              }}>
                Book Now
              </Button>
            </Toolbar>
          </AppBar>
        </Box>
    );
};

export default LandingNavBar;