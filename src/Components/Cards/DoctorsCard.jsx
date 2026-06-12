import { Box, Button, Card, CardActions, CardContent, CardHeader, CardMedia, Typography, Dialog, DialogTitle, TextField, MenuItem, DialogContent } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import doctor1 from "../../assets/images/doctor1.jpg"
import doctor2 from "../../assets/images/doctor2.jpg"
import doctor3 from "../../assets/images/doctor3.jpg"
import doctor4 from "../../assets/images/doctor4.jpg"
import theme from "../../theme/theme";

const DoctorsCard = ({ limit,filteredDoctors }) => {
    const navigate = useNavigate();

    const HandleGoToDoctorProflile = (id) => {
        navigate(`/Doctor/${id}`)
    };

    const [openDialog, setOpenDialog] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const handleOpenDialog = ({doctor}) => {
        setSelectedDoctor(doctor);
        setAppointmentFormData(prevData => ({ ...prevData, doctorName: doctor.name }));
        setOpenDialog(true);
        setErrors({}); 
        console.log(doctor.name)
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedDoctor(null);
        setAppointmentFormData({
            fullName: '',
            phoneNumber: '',
            email: '',
            doctorName: '',
            date: '',
            time: '',
        });
        setFilteredTimes([]);
    };

    const [AppointmentFormData, setAppointmentFormData] = useState({
        fullName:'',
        phoneNumber:'',
        email:'',
        doctorName:'',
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
            {filteredDoctors.slice(0, limit).map((doctor) => (
                <Card onClick={() => handleOpenDialog({doctor})}
                key={doctor.id}
                sx={{maxWidth:350,
                borderRadius:'20px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,my:2,
                transition: '0.3s',
                "&:hover":{borderColor:theme.palette.primary.main,transform: 'translateY(-10px)'}}}>
                    <CardMedia image={doctor.photo} 
                    sx={{ height: 150,
                        width:150,
                        borderRadius:'50%',
                        mx: 'auto',my:4,
                        "&:hover":{scale:1.2},
                     }}/>
                    <Typography variant="h5" sx={{textAlign:'center',fontWeight:'900',color:'black'}}>
                        {doctor.name}
                    </Typography>
                    <CardHeader title={doctor.position} sx={{textAlign:'center',color:theme.palette.primary.main,}}/>
                    <CardContent>
                        <Typography sx={{textAlign:'center',color:'GrayText'}}>
                            {doctor.description}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button fullWidth 
                        onClick={() => HandleGoToDoctorProflile(doctor.id)}
                        sx={{textAlign:'center',
                            color:'black',
                            fontWeight:'700',
                            borderRadius:'30px',
                            "&:hover":{backgroundColor:theme.palette.secondary.main}}}>
                            View Profile
                        </Button>
                    </CardActions>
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
                        Doctor Name
                    </Typography>
                    <TextField size="small"
                    type="text"  
                    value={AppointmentFormData.doctorName}
                    onChange={handleOnChange("doctorName")}
                    error={!!errors.doctorName}
                    helperText={errors.doctorName}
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
    )
};

export default DoctorsCard;