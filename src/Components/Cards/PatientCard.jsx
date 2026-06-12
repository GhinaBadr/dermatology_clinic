import { Avatar, Box, Card, CardContent, CardHeader, Typography } from "@mui/material";
import React, { useState } from "react";
import avatar1 from "../../assets/images/avatar1.jpg";
import avatar2 from "../../assets/images/avatar2 (1).jpg";
import avatar3 from "../../assets/images/avatar3 (1).jpg";
import theme from "../../theme/theme";

const PatientCard = () => {
    const [patients,setPatients] = useState([
        {
            avatar:avatar1,
            name:'Alice M.',
            date:'2 days ago',
            content:'"The clinic is beautiful and the staff is incredibly professional. My skin has never looked better! The dark mode theme of the clinic itself is relaxing."'
        },
        {
            avatar:avatar2,
            name:'John D.',
            date:'1 week ago',
            content:'"Dr. Sloan was very attentive and explained everything clearly. I appreciated the digital check-in process. Highly recommend."'
        },
        {
            avatar:avatar3,
            name:'Kelly R.',
            date:'2 weeks ago',
            content:'"A truly premium experience. The booking process was easy and the results are amazing. Best dermatology clinic in the city."'
        },
    ]);

    return(
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
            {patients.map((patient) => (
                <Card 
                key={patient.name}
                sx={{maxWidth:300,
                borderRadius:'20px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,my:2,
                p:2,
                transition: '0.3s',
                "&:hover":{borderColor:theme.palette.primary.main}}}>
                    <CardHeader 
                    avatar={<Avatar src={patient.avatar}/>}
                    title={patient.name}
                    subheader={patient.date}
                    sx={{textAlign:'left',}}/>
                    <CardContent>
                        <Typography variant="body2" sx={{textAlign:'left'}}>
                            {patient.content}
                        </Typography>
                    </CardContent>
                </Card>
            ))}
        </Box>
    );
};

export default PatientCard;