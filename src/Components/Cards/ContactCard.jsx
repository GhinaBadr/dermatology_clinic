import { Box, Typography } from "@mui/material";
import React from "react";
import ContactSupportOutlinedIcon from '@mui/icons-material/ContactSupportOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import theme from "../../theme/theme";

const ContactCard = () => {
    return(
        <Box 
        sx={{borderRadius:'20px',
        borderWidth:'2px',
        borderColor:'ButtonHighlight',
        boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
        width:600,
        py:2,px:7}}>
            <Box sx={{display:'flex',alignItems:'center',gap:2,p:2}}>
                <ContactSupportOutlinedIcon sx={{fontSize:'46px',
                    color:theme.palette.primary.main,
                    p:1,}}/>
                <Typography variant="h5" sx={{fontWeight:'800',textAlign:'left'}}>
                    Contact Us
                </Typography>
            </Box>
            <Box sx={{display:'flex',alignItems:'center',gap:2,p:2}}>
                <LocationOnOutlinedIcon sx={{fontSize:'46px',
                    color:theme.palette.primary.main,
                    backgroundColor:theme.palette.secondary.main,
                    borderRadius:'50%',
                    p:1,}}/>
                <Box >
                    <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                        Visit Us
                    </Typography>
                    <Typography sx={{textAlign:'left',color:'GrayText'}}>
                        homs,syria
                    </Typography>
                </Box>
            </Box>
            <Box sx={{display:'flex',alignItems:'center',gap:2,p:2}}>
                <LocalPhoneOutlinedIcon sx={{fontSize:'46px',
                    color:theme.palette.primary.main,
                    backgroundColor:theme.palette.secondary.main,
                    borderRadius:'50%',
                    p:1,}}/>
                <Box>
                    <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                        Call Us
                    </Typography>
                    <Typography sx={{textAlign:'left',color:'GrayText'}}>
                        0995545773
                    </Typography>
                </Box>
            </Box>
            <Box sx={{display:'flex',alignItems:'center',gap:2,p:2}}>
                <EmailOutlinedIcon sx={{fontSize:'46px',
                    color:theme.palette.primary.main,
                    backgroundColor:theme.palette.secondary.main,
                    borderRadius:'50%',
                    p:1,}} />
                <Box>
                    <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                        Email Us
                    </Typography>
                    <Typography sx={{textAlign:'left',color:'GrayText'}}>
                        hello@dermoglow.com
                    </Typography>
                </Box>
            </Box>
            {/* <Box sx={{p:2,maxWidth:'400px',width:'400px'}}>
                <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                    Clinic Hours
                </Typography>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                    <Typography sx={{color:'GrayText',textAlign:'left'}}>
                        Mon - Fri:
                    </Typography>
                    <Typography sx={{textAlign:'left'}}>
                        9:00 AM - 6:00 PM
                    </Typography>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                    <Typography sx={{color:'GrayText',textAlign:'left'}}>
                        Saturday:
                    </Typography>
                    <Typography sx={{textAlign:'left'}}>
                        10:00 AM - 4:00 PM
                    </Typography>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                    <Typography sx={{color:'GrayText',textAlign:'left'}}>
                        Sunday:
                    </Typography>
                    <Typography sx={{color:'GrayText',textAlign:'left'}}>
                        Closed
                    </Typography>
                </Box>
            </Box> */}
        </Box>
    );
};

export default ContactCard;