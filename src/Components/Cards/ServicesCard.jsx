import { Box, Button, Card, CardActions, CardContent, CardHeader, CardMedia, Container, Typography } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import theme from "../../theme/theme";

const ServicesCard = () => {
    const [services,setServices] = useState([
        {  
            id:1,
            icon:<MedicalServicesOutlinedIcon sx={{color:'white'}}/>,
            title:'Medical Dermatology',
            content:'Diagnosis and treatment of skin conditions like acne, eczema, and psoriasis with modern techniques.'
        },
        {
            id:2,
            icon:<FaceRetouchingNaturalOutlinedIcon sx={{color:'white'}}/>,
            title:'Cosmetic Treatments',
            content:'Botox, fillers, and advanced chemical peels to rejuvenate your appearance naturally.'
        },
        {
            id:3,
            icon:<FlashOnOutlinedIcon sx={{color:'white'}}/>,
            title:'Laser Therapy',
            content:'State-of-the-art laser solutions for scarring, hair removal, and pigmentation correction.'
        },
        {
            id:4,
            icon:<LocalHospitalOutlinedIcon sx={{color:'white'}}/>,
            title:'Cancer Screening',
            content:'Early detection and comprehensive prevention services for long-term skin health.'
        },
    ]);

    const navigate = useNavigate();

    const HandleGoToServiceDetailes = (id) => {
        navigate(`/Service/${id}`)
    };

    return(
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
        {services.map((service) => (
            <Card 
            key={service.id} 
            sx={{ maxWidth: 275,
                borderRadius:'30px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,
                py:2,
                transition: '0.3s',
                "&:hover":{borderColor:theme.palette.primary.main,transform:'translateY(-10px)'} }}>
                <Box sx={{width:'50px',
                    height:'50px',
                    borderRadius:'50%',
                    backgroundColor:theme.palette.primary.main,
                    display:'flex',
                    alignItems:'center',
                    justifyContent:'center',
                    mx:2,mt:2,
                    "&:hover":{scale:1.2}}}>
                        {service.icon}
                </Box>
                <CardHeader title={service.title} sx={{textAlign:'left'}}/>
                <CardContent>
                    <Typography variant="body2" sx={{textAlign:'left',color: 'text.secondary'}}>
                        {service.content}
                    </Typography>
                </CardContent>
                <CardActions>
                    <Button 
                    onClick={() => HandleGoToServiceDetailes(service.id)}
                    variant="text" 
                    sx={{textAlign:'left',
                    color:'black',
                    fontWeight:'700',
                    alignItems:'center',
                    "&:hover":{color:theme.palette.primary.main}}}>
                        Learn more 
                        <ArrowRightAltIcon/>
                    </Button>
                </CardActions>
            </Card>
        ))}
        </Box>
    )
};

export default ServicesCard;