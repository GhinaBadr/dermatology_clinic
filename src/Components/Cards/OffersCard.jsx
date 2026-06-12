import { Box, Card, CardActions, CardContent, CardHeader, CardMedia, Typography, TextField, Button, Dialog, DialogTitle, MenuItem } from "@mui/material";
import React, {useState} from "react";
import theme from "../../theme/theme";

const OffersCard = ({filteredOffers}) => {    
    return(
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
            {filteredOffers.map((offer) => (
                <Card
                key={offer.id}
                sx={{maxWidth:450,
                    borderRadius:'20px',
                    borderWidth:'2px',
                    borderColor:'ButtonHighlight',
                    mb:4,my:2,
                    transition: '0.3s',
                    "&:hover":{scale:1.1}
                }}>
                    <Box sx={{display:'flex'}}>
                        <CardMedia  image={offer.image}
                        sx={{height:210,width:200}}/>
                        <Box>
                            <CardHeader title={offer.title} 
                            sx={{textAlign:'left',fontWeight:'600',color:theme.palette.primary.main}}/>
                            <CardContent>
                                <Typography sx={{textAlign:'left'}}>
                                    {offer.description}
                                </Typography>
                                <Typography sx={{textAlign:'left',fontWeight:'600'}}>
                                    {offer.duration}
                                </Typography>
                                <Typography variant="h6" sx={{textAlign:'left',fontWeight:'600',color:'red'}}>
                                    {offer.discount}
                                </Typography>
                            </CardContent>
                        </Box>
                    </Box>
                </Card>
            ))}
        </Box>
    );
};

export default OffersCard;