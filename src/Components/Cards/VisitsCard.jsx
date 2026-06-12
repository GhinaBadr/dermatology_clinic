import { Box, Button, Card, CardActions, CardContent, CardHeader, Typography } from "@mui/material";
import React from "react";
import theme from "../../theme/theme";

const VisitsCard = ({upcomingVisits}) => {
    return(
        <Box sx={{display:'flex',justifyContent:'left',gap:10,flexWrap:'wrap',my:2}}>
            {upcomingVisits.map((visit) => (
                <Card 
                key={visit.id}
                sx={{maxWidth:450,
                    borderRadius:'20px',
                    borderWidth:'2px',
                    borderColor:'ButtonHighlight',
                    mb:4,my:2,px:7,py:2,
                    transition: '0.3s',
                    "&:hover":{scale:1.1,borderColor:theme.palette.primary.main}
                }}>
                    <CardHeader title={visit.doctorName} sx={{color:theme.palette.primary.main,textAlign:'left'}}/>
                    <CardContent>
                        <Typography sx={{fontWeight:'600',fontSize:'18px',textAlign:'left'}}>
                            Date : {visit.date}
                        </Typography>
                        <Typography sx={{fontWeight:'600',fontSize:'18px',textAlign:'left'}}>
                            Time : {visit.time}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button variant="outlined" size="large" sx={{color:theme.palette.primary.main,borderColor:theme.palette.primary.main,mx:1}}>
                            Reschedule
                        </Button>
                        <Button variant="contained" size="large"  sx={{backgroundColor:theme.palette.primary.main,mx:1}}>
                            Cancel
                        </Button>
                    </CardActions>
                </Card>
            ))}
        </Box>
    )
};

export default VisitsCard;