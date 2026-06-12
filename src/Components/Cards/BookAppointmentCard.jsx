import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import React, { useState } from "react";
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import theme from "../../theme/theme";

const BookAppointmentCard = () => {
    const [AppointmentFormData, setAppointmentFormData] = useState({
        fullName:'',
        phoneNumber:'',
        email:'',
        reason:'',
        date:'',
        time:'',
        Additionalconcerns:'',
        doctorName:'',
    });

    const [errors, setErrors] = useState({});

    const handleOnChange = (field) => (event) => { 
        setAppointmentFormData({ ...AppointmentFormData, [field]: event.target.value });
    };

    const validate = () => {
        let newErrors = {};
        if (!AppointmentFormData.fullName.trim()) { newErrors.fullName = "Full name is required"; }
        if (!AppointmentFormData.phoneNumber.match(/^[0-9]{9,15}$/)) { newErrors.phoneNumber = "Enter a valid phone number (9-15 digits)"; }
        if (!AppointmentFormData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { newErrors.email = "Enter a valid email address"; }
        if (!AppointmentFormData.reason) { newErrors.reason = "Please select a reason"; }
        if (!AppointmentFormData.date) { newErrors.date = "Please choose a date"; }
        if (!AppointmentFormData.time) { newErrors.time = "Please choose a time"; }
        if (!AppointmentFormData.doctorName) { newErrors.doctorName = "Please choose a doctor"; }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleOnSubmit = () => {
        if (validate()) {
            console.log("Form Submitted:", AppointmentFormData)
            alert("Appointment booked successfully!");
        };
    };
    return(
        <Box
        sx={{borderRadius:'20px',
        borderWidth:'2px',
        borderColor:'ButtonHighlight',
        boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
        p:5,}}>
            <Typography variant="h5" sx={{textAlign:'left',fontWeight:'900'}}>
                Book an Appointment
            </Typography>
            <Typography sx={{color:'GrayText',textAlign:'left'}}>
                Please fill out the form below. 
            </Typography>
            <Box sx={{maxWidth:550,width:550}}>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{textAlign:'left'}}>
                        Full Name
                    </Typography>
                    <TextField size="small" type="text" placeholder="Jane Doe"
                    value={AppointmentFormData.fullName} 
                    onChange={handleOnChange("fullName")}
                    error={!!errors.fullName}
                    helperText={errors.fullName}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{textAlign:'left'}}>
                        Phone Number
                    </Typography>
                    <TextField size="small" type="tel" placeholder="0943494301"
                    value={AppointmentFormData.phoneNumber}
                    onChange={handleOnChange("phoneNumber")}
                    error={!!errors.phoneNumber}
                    helperText={errors.phoneNumber}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{textAlign:'left'}}>
                        Email Address
                    </Typography>
                    <TextField size="small" type="email" placeholder="Jane Doe@gamil.com"
                    value={AppointmentFormData.email}
                    onChange={handleOnChange("email")}
                    error={!!errors.email}
                    helperText={errors.email}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography  sx={{textAlign:'left'}}>
                        Reason for Visit
                    </Typography>
                    <TextField size="small" select defaultValue="General Consultation" 
                    value={AppointmentFormData.reason}
                    onChange={handleOnChange("reason")}
                    error={!!errors.reason}
                    helperText={errors.reason}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}>
                        <MenuItem value="General Consultation">General Consultation</MenuItem>
                        <MenuItem value="Acne Treatment">Acne Treatment</MenuItem>
                        <MenuItem value="Skin Cancer Screening">Skin Cancer Screening</MenuItem>
                        <MenuItem value="Mole Removal / Skin Check">Mole Removal / Skin Check</MenuItem>
                        <MenuItem value="Cosmetic Treatment">Cosmetic Treatment</MenuItem>
                        <MenuItem value="Laser Treatment">Laser Treatment</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                    </TextField>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{textAlign:'left'}}>
                        Preferred Date
                    </Typography>
                    <TextField size="small" type="date" 
                    value={AppointmentFormData.date}
                    onChange={handleOnChange("date")}
                    error={!!errors.date}
                    helperText={errors.date}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                        Preferred Time
                    </Typography>
                    <TextField size="small" select defaultValue="Morning(9AM - 12PM)" 
                    value={AppointmentFormData.time}
                    onChange={handleOnChange("time")}
                    error={!!errors.time}
                    helperText={errors.time}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}>
                        <MenuItem value="Morning(9AM - 12PM)">Morning(9AM - 12PM)</MenuItem>
                        <MenuItem value="Afternoon(12PM - 4PM)">Afternoon(12PM - 4PM)</MenuItem>
                        <MenuItem value="Late Afternoon">Late Afternoon(4PM - 6PM)</MenuItem>
                    </TextField>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                        Preferred Doctor
                    </Typography>
                    <TextField size="small" select defaultValue="Any Doctor" 
                    value={AppointmentFormData.time}
                    onChange={handleOnChange("doctorName")}
                    error={!!errors.doctorName}
                    helperText={errors.doctorName}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}>
                        <MenuItem value="Dr. Alana Ray">Dr. Alana Ray</MenuItem>
                        <MenuItem value="Dr. James Chen">Dr. James Chen</MenuItem>
                        <MenuItem value="Dr. Sarah Miller">Dr. Sarah Miller(4PM - 6PM)</MenuItem>
                        <MenuItem value="Dr. Mark Sloan">Dr. Mark Sloan</MenuItem>
                        <MenuItem value="Any Doctor">Any Doctor</MenuItem>
                    </TextField>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                    <Typography sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                        Additional Concerns
                    </Typography>
                    <TextField size="large" 
                    value={AppointmentFormData.Additionalconcerns}
                    onChange={handleOnChange("Additionalconcerns")}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Button fullWidth variant="contained" 
                onClick={handleOnSubmit}
                sx={{my:2,borderRadius:'15px',backgroundColor:theme.palette.primary.main,fontWeight:'900'}}>
                    Book an Appointment
                </Button>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'center',gap:1,py:2}}>
                    <LockOutlinedIcon sx={{fontSize:'18px',color:theme.palette.primary.main}}/>
                    <Typography  sx={{fontSize:'16px',color:'GrayText'}}>
                        Your information is secure and HIPAA compliant.
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default BookAppointmentCard;