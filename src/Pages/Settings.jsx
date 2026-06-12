import {Box, Card, CardContent, Typography, Avatar, TextField, Button, Grid, Tabs, Tab, Switch, FormControlLabel, Divider,} from "@mui/material";
import React, { useState } from "react";
import theme from "../theme/theme";
import PatientNavBar from "../Components/NavBars/PatientNavBar";

const Settings = () => {
  const [tab, setTab] = useState(0);

  return (
    <>
    <PatientNavBar/>
    <Box maxWidth={800} sx={{my:5,mx:5}}>
      <Typography variant="h5" fontWeight="bold" sx={{my:2,textAlign:'left'}} >
        Profile Settings
      </Typography>
      <Card sx={{ borderRadius: 4 }}>
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          textColor='secondary'
          variant="scrollable"
          sx={{'& .MuiTabs-indicator': {backgroundColor: theme.palette.primary.main,},
          '& .MuiTab-root.Mui-selected': {color:theme.palette.primary.main},}}>
          <Tab label="Personal Info" />
          <Tab label="Medical Info" />
          <Tab label="Security" />
          <Tab label="Notifications" />
        </Tabs>
        <Divider />
        <CardContent>
          {tab === 0 && (
            <>
              <Box display="flex" alignItems="center" gap={2} mb={3} >
                <Avatar sx={{ width: 64, height: 64 }} />
                <Button  sx={{background:theme.palette.primary.main ,color:"#ffff"}}>Change Photo</Button>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="First Name" defaultValue="Ghena"
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}} />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Last Name" defaultValue="Ahmad" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="Email" defaultValue="ghena@mail.com" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="Phone" defaultValue="+963 9xx xxx xxx" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="Address" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Gender"
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Emergency Contact"
                    helperText="Name & phone number"
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>
              </Grid>

              <Box mt={3} textAlign="right">
                <Button  sx={{background:theme.palette.primary.main ,color:"#ffff"}}>Save Changes</Button>
              </Box>
            </>
          )}
          {tab === 1 && (
            <>
              <Typography fontWeight="bold" mb={2}>
                Medical Information
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Blood Type" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Allergies" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12} >
                  <TextField
                    fullWidth
                    label="Chronic Conditions"
                    multiline
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Current Medications"
                    multiline
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>
              </Grid>

              <Box mt={3} textAlign="right">
                <Button  sx={{background:theme.palette.primary.main ,color:"#ffff"}}>Save Medical Info</Button>
              </Box>
            </>
          )}
          {tab === 2 && (
            <>
              <Typography fontWeight="bold" mb={2}>
                Security Settings
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth type="password" label="Current Password" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth type="password" label="New Password" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}} />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    type="password"
                    label="Confirm New Password"
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>
              </Grid>

              <Box mt={3} textAlign="right">
                <Button  sx={{background:theme.palette.primary.main,color:"#ffff"}}>Update Password</Button>
              </Box>
            </>
          )}
          {tab === 3 && (
            <>
              <Typography fontWeight="bold" mb={2}>
                Notification Preferences
              </Typography>

              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Appointment reminders"
                sx={{'& .MuiSwitch-switchBase.Mui-checked': {color: theme.palette.primary.main,},
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {backgroundColor:theme.palette.primary.main, },}}/>

              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Medical alerts"
                sx={{'& .MuiSwitch-switchBase.Mui-checked': {color: theme.palette.primary.main,},
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {backgroundColor:theme.palette.primary.main, },}}/>

              <FormControlLabel
                control={<Switch />}
                label="Offers & promotions"
                sx={{'& .MuiSwitch-switchBase.Mui-checked': {color: theme.palette.primary.main,},
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {backgroundColor:theme.palette.primary.main, },}}/>

              <Box mt={3} textAlign="right">
                <Button sx={{background:theme.palette.primary.main ,color:"#ffff"}}>Save Preferences</Button>
              </Box>
            </>
          )}
        </CardContent>
      </Card>
    </Box>
    </>
  );
};

export default Settings;