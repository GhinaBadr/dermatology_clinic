import React from "react";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Box,Button,Typography } from "@mui/material";
import skincare1 from "../assets/images/skin1.jpg";
import skincare2 from "../assets/images/skin2.jpg";
import skincare3 from "../assets/images/skin3.avif"
import skincare4 from "../assets/images/skin4.jpg";
import skincare5 from "../assets/images/skin5.jpg";
import skincare6 from "../assets/images/skin6.jpg"
import skincare7 from "../assets/images/skin7.jpg"
import skincare8 from "../assets/images/skin8.avif"
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';
import FaceUnlockOutlinedIcon from '@mui/icons-material/FaceUnlockOutlined';
import theme from "../theme/theme";

const SkinCare = () => {
    const images = [skincare1,skincare2,skincare3,skincare4,skincare5,skincare6,skincare7,skincare8];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
     const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
    }, []);    

    const navigate = useNavigate();

    const HandleGoToSkinTypeIdentification = () =>{
        navigate('/SkinCare/SkinTypeIdentification');
    };

    const HandleGoToChoosingSkincareRoutine = () =>{
        navigate('/SkinCare/ChoosingSkincareRoutine');
    };

    const HandleGoToGuidelines = () =>{
        navigate('/SkinCare/Guidelines');
    };
 
    return(
        <>
        <PatientNavBar/>
        <Box sx={{display:'flex',justifyContent:'space-around',my:5,mx:5}}>
        <Box sx={{display:'flex',flexDirection:'column'}}>
        <Box sx={{boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            borderRadius:"70px 20px ",
            p: 7,height: "450px",
            width:"500px",
            overflow: "hidden",
            position: "relative",}}>
             <Box
              sx={{                                         
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                bgcolor: "rgba(255,255,255,0.45)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                p: 4,
                gap: 1,
              }}
            >
        <Typography
        variant="h6"
        component="div"
        sx={{textAlign:'left',color:theme.palette.primary.main,fontWeight:'900',mb:3}}>
            Discover Your Perfect Skincare Regimen with Our Comprehensive Guide.
        </Typography>
        <Box>
            <Box sx={{display:'flex',gap:2,alignItems:'center',my:2}}>
                <FaceRetouchingNaturalOutlinedIcon sx={{fontSize:'30px',
                    color:theme.palette.primary.main}}/>
                <Typography sx={{textAlign:'left'}}>
                    We wiil help you choose the right skincare routine to restore your skin's glow.
                </Typography>
            </Box>
            <Button fullWidth
            variant="text" 
            sx={{color:'black',
            fontWeight:'700',
            textAlign:'center',
            borderRadius:'30px',
            backgroundColor:theme.palette.secondary.main,
            mb:5,
            "&:hover":{color:theme.palette.primary.main,backgroundColor:theme.palette.secondary.main3}}}
            onClick={HandleGoToChoosingSkincareRoutine}>
                try it
            </Button>
            <Box sx={{display:'flex',gap:2,alignItems:'center',my:2}}>
                <FaceUnlockOutlinedIcon sx={{fontSize:'30px',
                    color:theme.palette.primary.main}}/>
                <Typography sx={{textAlign:'left'}}>
                    We wiil help you determine your skin type so you can take proper care of it.
                </Typography>
            </Box>
            <Button fullWidth
            variant="text" 
            sx={{color:'black',
            fontWeight:'700',
            textAlign:'center',
            borderRadius:'30px',
            backgroundColor:theme.palette.secondary.main,
            "&:hover":{color:theme.palette.primary.main,backgroundColor:theme.palette.secondary.main3,}}}
            onClick={HandleGoToSkinTypeIdentification}>
                try it
            </Button>
        </Box>
        </Box> 
        </Box>
        </Box>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            maxWidth: "400px",
            height: "450px",
            borderRadius: "20px",
            backgroundImage: `url(${images[currentIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "0.8s ease-in-out",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
          }}
        />     
        </Box>  
        </>
    );
};

export default SkinCare;