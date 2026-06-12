import { Box, Card, CardMedia, CardHeader, CardContent, CardActions, Button, Typography, Dialog, DialogTitle, TextField, MenuItem, DialogContent } from "@mui/material";
import React, { useState, useEffect } from "react";
import specialty1 from "../../assets/images/specialty1.jpg";
import theme from "../../theme/theme";

const SpecialtiesCard  = ({ filteredSpecialties}) => {
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedSpecialty, setSelectedSpecialty] = useState(null);

    const handleOpenDialog = ({specialty}) => {
        setSelectedSpecialty(specialty);
        setAppointmentFormData(prevData => ({ ...prevData, specialtyName: specialty.name }));
        setOpenDialog(true);
        setErrors({}); 
        console.log(specialty.name)
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedSpecialty(null);
        setAppointmentFormData({
            fullName: '',
            phoneNumber: '',
            email: '',
            specialtyName: '',
            date: '',
            time: '',
        });
        setFilteredTimes([]);
    };

    const [AppointmentFormData, setAppointmentFormData] = useState({
        fullName:'',
        phoneNumber:'',
        email:'',
        specialtyName:'',
        date:'',
        time:'',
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
        if (!AppointmentFormData.date) { newErrors.date = "Please choose a date"; }
        if (!AppointmentFormData.time) { newErrors.time = "Please choose a time"; }
        if (!AppointmentFormData.specialtyName) { newErrors.specialtyName = "Please choose a specialty"; }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleOnSubmit = () => {
        if (validate()) {
            console.log("Form Submitted:", AppointmentFormData)
            alert("Appointment booked successfully!");
        };
    };

    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const today = new Date();
    
    const minDate = formatDate(today); 
    console.log("Min Date (Today):", minDate);
    
    const nextMonthDate = new Date();
    nextMonthDate.setMonth(today.getMonth() + 1); 
    
    const maxDate = formatDate(nextMonthDate);
    console.log("Max Date (Next Month):", maxDate);
        
    const allAvailableTimes = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
        "13:00", "13:30", "14:00", "14:30", "15:00", "15:30","16:00", "16:30", "17:00"];
    
    const [filteredTimes, setFilteredTimes] = useState([]);

    useEffect(() => {
        if (AppointmentFormData.date) {
            setFilteredTimes(allAvailableTimes);
        } else {
            setFilteredTimes([]);
        }
        setAppointmentFormData(prevData => ({ ...prevData, time: '' }));
    }, [AppointmentFormData.date]); 
    
    return(
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
            {filteredSpecialties.map((specialty) => (
                <Card onClick={() => handleOpenDialog({specialty})}
                key={specialty.id}
                sx={{maxWidth:400,
                borderRadius:'20px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,my:2,p:2,
                transition: '0.3s',
                "&:hover":{borderColor:theme.palette.primary.main,transform: 'translateY(-10px)'}}}>
                    <CardMedia image={specialty.photo} 
                    sx={{height:'150px',
                        width:'150px',
                        borderRadius:'50%',
                        mx: 'auto',my:4,
                        "&:hover":{scale:1.2},
                    }}/>
                    <Typography variant="h5" sx={{textAlign:'left',fontWeight:'900',color:'black',my:1}}>
                        {specialty.name}
                    </Typography>
                    <Typography variant="h5" sx={{textAlign:'left',color:theme.palette.primary.main,my:1}}>
                        {specialty.position}
                    </Typography>
                    <Typography sx={{textAlign:'left',fontWeight:'600'}}>
                        Years Of Experience : {specialty.yearsOfExperience}
                    </Typography>
                    <Typography sx={{textAlign:'left',fontWeight:'600'}}>
                        Device : {specialty.device}
                    </Typography>
                    {/* <CardContent>
                        <Typography sx={{textAlign:'center',color:'GrayText'}}>
                            {specialty.description}
                        </Typography>
                    </CardContent> */}
                    {/* <CardActions>
                        <Button fullWidth 
                        // onClick={() => HandleGoToDoctorProflile(doctor.id)}
                        sx={{textAlign:'center',
                            color:'black',
                            fontWeight:'700',
                            borderRadius:'30px',
                            backgroundColor:'#d3e1f5ff',
                            my:2,
                            "&:hover":{backgroundColor:'rgb(162, 190, 228)'}}}>
                            View Profile
                        </Button>
                    </CardActions> */}
                </Card>
            ))}
           {/* Book An Appointment */}
            <Dialog open={openDialog} onClose={handleCloseDialog} >
                <DialogTitle sx={{fontWeight:'700',fontSize:'28px'}}>
                    Book An Appointment  
                </DialogTitle>
                <DialogContent>
                    <Typography sx={{color:'GrayText'}}>
                        Please fill out the form below.
                    </Typography>
                    <Box sx={{ mt:3 }}>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:1,gap:10}}>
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
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:1,gap:10}}>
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
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:1,gap:10}}>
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
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:1,gap:10}}>
                    <Typography sx={{textAlign:'left'}}>
                        Preferred Date
                    </Typography>
                    <TextField size="small" type="date" 
                    value={AppointmentFormData.date}
                    onChange={handleOnChange("date")}
                    error={!!errors.date}
                    helperText={errors.date}
                    inputProps={{min: minDate,max: maxDate,}}
                    sx={{width:210,'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:1,gap:10}}>
                    <Typography sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                        Preferred Time
                    </Typography>
                    <TextField select size="small" label="Select Time"
                    value={AppointmentFormData.time}
                    onChange={handleOnChange('time')}
                    error={!!errors.time}
                    helperText={errors.time || (AppointmentFormData.date && filteredTimes.length === 0 ? "No available times for this date" : "")}
                    disabled={!AppointmentFormData.date || filteredTimes.length === 0} // Disable if no date selected or no times available
                    sx={{width:210, '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}>
                        {/* Placeholder/disabled options */}
                        {!AppointmentFormData.date && (
                            <MenuItem value="" disabled>
                                Please select a date first
                            </MenuItem>
                        )}
                        {AppointmentFormData.date && filteredTimes.length === 0 && (
                            <MenuItem value="" disabled>
                                No times available for this date
                            </MenuItem>
                        )}

                        {/* Actual time options */}
                        {filteredTimes.map((timeOption) => (
                            <MenuItem key={timeOption} value={timeOption}>
                                {timeOption}
                            </MenuItem>
                        ))}
                    </TextField>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:1,gap:10}}>
                    <Typography sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2}}>
                        Specialty Name
                    </Typography>
                    <TextField size="small"
                    type="text"  
                    value={AppointmentFormData.specialtyName}
                    onChange={handleOnChange("specialtyName")}
                    error={!!errors.specialtyName}
                    helperText={errors.specialtyName}
                    InputProps={{readOnly: true,  }}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                </Box>
                <Button fullWidth variant="contained" 
                onClick={handleOnSubmit}
                sx={{mt:2,borderRadius:'15px',backgroundColor:theme.palette.primary.main,fontWeight:'900'}}>
                    Book an Appointment
                </Button>
                </Box>
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default SpecialtiesCard;