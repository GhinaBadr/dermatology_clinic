import React, { useState } from "react";
import { Box, Card, CardContent, CardHeader, CardMedia, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import theme from "../../theme/theme";

const DevicesCard = ({filteredDevices}) => {
    const navigate = useNavigate();

    const HandleGoToDeviceDetailes = (id) => {
        navigate(`/Device/${id}`)
    };
    return(
        <>
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
            {filteredDevices.map((device) => (
                <Card onClick={() => HandleGoToDeviceDetailes(device.id)}
                key={device.id}
                sx={{maxWidth:350,
                borderRadius:'20px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,my:2,
                transition: '0.3s',
                "&:hover":{borderColor:theme.palette.primary.main,transform: 'translateY(-10px)'}}}>
                    <CardMedia image={device.image}
                     sx={{ height: 150,
                        width:150,
                        mx: 'auto',my:4,
                        "&:hover":{scale:1.2},
                     }} />
                    <CardHeader title={device.name} sx={{color:theme.palette.primary.main,textAlign:'left'}} />
                    <CardContent>
                        <Typography sx={{color:'GrayText',textAlign:'left'}}>
                            {device.description}
                        </Typography>
                    </CardContent>
                </Card>
            ))}
        </Box>
        </>
    );
};

export default DevicesCard;