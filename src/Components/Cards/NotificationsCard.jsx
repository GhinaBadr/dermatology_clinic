import { Card, CardContent, Typography } from "@mui/material";
import React from "react";
import theme from "../../theme/theme";

const NotificationsCard = ({notifications}) => {
    return(
        <>
        {notifications && notifications.length > 0 ? (
            notifications.map((notification) => (
                <Card key={notification.id}
                sx={{borderRadius:'20px',
                    borderWidth:'2px',
                    borderColor:theme.palette.primary.main,
                    mb:4,my:2,
                    transition: '0.3s',
                    "&:hover":{scale:1.03}}} >
                    <CardContent>
                        <Typography sx={{textAlign:'left'}}>
                            {notification.content}
                        </Typography>
                    </CardContent>
                </Card>
            ))
        ) : (
            <Typography variant="h6" color="text.secondary" >
                No Notifications Yet.
            </Typography>
        )}
        </>
    );
};

export default NotificationsCard;

