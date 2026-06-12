import React, { useState } from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Box } from "@mui/material";
import notifiction from "../assets/images/notifiction1.jpg";
import NotificationsCard from "../Components/Cards/NotificationsCard";

const Notifications = () => {
    const [notifications, setNotifications] = useState([
        {
            id:1,
            content:'We would like to remind you of your appointment at our clinics scheduled for August 2, 2026, at 12 PM.'
        },
        {
            id:2,
            content:'We would like to remind you of your appointment at our clinics scheduled for August 2, 2026, at 12 PM.'
        }
    ]);

    return(
        <>
        <PatientNavBar/>
        <Box 
        sx={{borderRadius:'20px',
        borderWidth:'2px',
        borderColor:'ButtonHighlight',
        boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
        display:'flex',
        alignItems:'center',
        gap:5,
        p:5,
        mx:5,my:5}}>
            <Box component="img"
            src={notifiction}
            sx={{borderRadius:'20px',width:'50%'}}/>
            <Box>
                <NotificationsCard notifications={notifications}/>
            </Box>
        </Box>
        </>
    );
};

export default Notifications;