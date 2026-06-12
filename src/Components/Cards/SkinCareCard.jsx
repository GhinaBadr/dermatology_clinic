import { Box, Button, Card, CardActions, CardContent, CardHeader, Typography } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import theme from "../../theme/theme";
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';
import FaceUnlockOutlinedIcon from '@mui/icons-material/FaceUnlockOutlined';
const SkinCareCard = () => {
    const [SkinCareFeatures,setSkinCareFeatures] = useState([
        {
            id:1,
            name:'skin type identification',
            description:"We wiil help you determine your skin type so you can take proper care of it.",
            icon:<FaceUnlockOutlinedIcon sx={{color:theme.palette.primary.main}}/>
        },
        {
            id:2,
            name:'choosing skincare routine',
            description:"We wiil help you choose the right skincare routine to restore your skin's glow.",
            icon:<FaceRetouchingNaturalOutlinedIcon sx={{color:theme.palette.primary.main}}/>
        },
    ]);

    const navigate = useNavigate();

    const HandleGoToSkinCare = (id) => {
        navigate(`/SkinCare`)
    };

    return(
        <Box sx={{display:'flex',alignItems:'center',justifyContent:'center',flexWrap:'wrap',my:7}}>
            {SkinCareFeatures.map((feature)=>(
                <Card
                key={feature.id}
                sx={{maxWidth: 350,
                    backgroundColor:"#f1f0ee",
                    borderRadius:'30px',
                    borderWidth:'2px',
                    borderColor:'ButtonHighlight',
                    py:2,mx:5,
                    transition: '0.3s',
                    "&:hover":{borderColor:theme.palette.primary.main,transform: 'translateY(-10px)'}
                }}>
                    <Box sx={{width:'50px',
                    height:'50px',
                    borderRadius:'50%',
                    backgroundColor:"#f8f8f8",
                    display:'flex',
                    alignItems:'center',
                    justifyContent:'center',
                    mx:2,mt:2,
                    "&:hover":{scale:1.2}}}>
                        {feature.icon}
                    </Box>
                    <CardHeader title={feature.name} sx={{textAlign:'left',color:theme.palette.primary.main}}/>
                    <CardContent>
                        <Typography variant="body2" sx={{textAlign:'left',color: 'text.secondary'}}>
                            {feature.description}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button fullWidth 
                        onClick={HandleGoToSkinCare}
                        variant="text" 
                        sx={{color:'black',
                        fontWeight:'700',
                        textAlign:'center',
                        borderRadius:'30px',
                        backgroundColor:theme.palette.secondary.main,
                        "&:hover":{color:theme.palette.primary.main}}}>
                            learn more
                        </Button>
                    </CardActions>
                </Card>
            ))};
        </Box>
    )
};

export default SkinCareCard;