import {Box, Card, CardContent, CardHeader, CardMedia, Typography } from "@mui/material";
import React from "react";
import theme from "../../theme/theme";

const InstructionsCard = ({filteredInstructions}) => {
    return(
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
            {filteredInstructions.map((instruction) => (
                <Card sx={{maxWidth:350,
                borderRadius:'20px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,my:2,
                transition: '0.3s',
                "&:hover":{scale:1.1}}}>
                    <CardHeader title={instruction.title}
                    sx={{textAlign:'left',color:theme.palette.primary.main}}/>
                    <CardContent>
                        <Typography sx={{textAlign:'left'}}>
                            {instruction.content}
                        </Typography>
                        <Typography sx={{textAlign:'right',fontSize:'14px',color:'GrayText',mt:1}}>
                            {instruction.date}
                        </Typography>
                    </CardContent>
                    <CardMedia image={instruction.image}
                    sx={{height:183,width:275,mx:4.5,borderRadius:'10px'}}/>
                </Card>
            ))}
        </Box>
    )
};

export default InstructionsCard;