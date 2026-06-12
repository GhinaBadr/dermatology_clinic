import {Box, Typography, Button, Grid, Card, CardContent, Avatar, Chip, Badge, CardHeader, CardMedia, Dialog, DialogTitle, DialogContent, TextField, DialogActions} from "@mui/material";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import LoopOutlinedIcon from "@mui/icons-material/LoopOutlined";
import EventIcon from "@mui/icons-material/Event";
import MessageIcon from "@mui/icons-material/Message";
import DescriptionIcon from "@mui/icons-material/Description";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import appLogo from "../assets/images/logo.png"
import theme from "../theme/theme";
import { useNavigate } from "react-router-dom";
import ArrowCircleLeftOutlinedIcon from '@mui/icons-material/ArrowCircleLeftOutlined';
import VisitsCard from "../Components/Cards/VisitsCard";
import VisitHistoryCard from "../Components/Cards/VisitHistoryCard";
import ArrowCircleRightOutlinedIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import { useState } from "react";

const PatientAppointments = () => {
  const [upcomingVisits, setUpcomingVisits] = useState([
    {
      id:1,
      date:'12-8-2026',
      time:'10 AM',
      doctorName:'Dr. Sarah Bennett',
      type:'Check-up',
    },
    {
      id:2,
      date:'19-8-2026',
      time:'11 AM',
      doctorName:'Dr. Sarah Bennett',
      type:'Check-up',
    },
  ]);

  const [visitHistory,setVisitsHistory] = useState([
    {
      id:1,
      date:'10-9-2025',
      time:'10 AM',
      doctorName:'Dr. Sarah Bennett',
      status:'Completed',
      report:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    },
    {
      id:2,
      date:'19-1-2026',
      time:'10 AM',
      doctorName:'Dr. Sarah Bennett',
      status:'Completed',
      report:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    },
    {
      id:3,
      date:'10-2-2026',
      time:'10 AM',
      doctorName:'Dr. Sarah Bennett',
      status:'Completed',
      report:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    },
    {
      id:4,
      date:'22-3-2026',
      time:'10 AM',
      doctorName:'Dr. Sarah Bennett',
      status:'Cancelled',
      report:'no report',
    },
  ]);

  const navigate = useNavigate();

  const [openDialog, setOpenDialog] = useState(false);
  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const [patientStory, setPatientStory] = useState({
    date:'',
    story:''
  });

  const handleOnChange = (field) => (event) => { 
    setPatientStory({ ...patientStory, [field]: event.target.value });
  };

  const handleOnSubmit = () => {
    if(patientStory.story === ""){
      alert("you must enter your story before auload ")
    }
    if(patientStory.story !== ""){
      patientStory.date = new Date().toLocaleDateString();
      console.log("Form Submitted:",patientStory);
      alert("story auload successfully!");
      setOpenDialog(false);
      patientStory.story="";
    }
  };

  return(
    <>
    <PatientNavBar/>
    <Box sx={{mx:5,my:5}}>
      <Typography variant="h4" fontWeight="bold" sx={{textAlign:'left'}}>
        My Appointments
      </Typography>
      <Typography color="text.secondary" sx={{textAlign:'left'}}>
        Manage your upcoming visits and view your history.
      </Typography>
      <Box sx={{display:'flex',alignItems:'center',gap:10}}>
        <Card sx={{display:'flex',
          alignItems:'center',
          justifyContent:'center',
          gap:2,borderWidth:'2px',
          borderColor:theme.palette.primary.main,
          borderRadius:'20px',
          my:3,px:2}}>
          <EventOutlinedIcon sx={{backgroundColor:theme.palette.primary.main,
            color:'white',borderRadius:'50%',width:'40px',height:'40px',p:1}}/>
          <Box>
            <CardContent>
              <Typography sx={{textAlign:'left'}}>Next Visit</Typography>
              <Typography sx={{textAlign:'left',fontWeight:'600',fontSize:'20px'}}>Oct 24</Typography>
              <Typography sx={{textAlign:'left'}}>In 3 days</Typography>
            </CardContent>
          </Box>
        </Card>
        <Card sx={{display:'flex',
          alignItems:'center',
          justifyContent:'center',
          gap:2,borderWidth:'2px',
          borderColor:theme.palette.primary.main,
          borderRadius:'20px',
          my:3,px:2,}}>
          <EventOutlinedIcon sx={{backgroundColor:theme.palette.primary.main,
            color:'white',borderRadius:'50%',width:'40px',height:'40px',p:1}}/>
          <Box>
            <CardContent>
              <Typography sx={{textAlign:'left'}}>Total Visits</Typography>
              <Typography sx={{textAlign:'left',fontWeight:'600',fontSize:'20px'}}>12</Typography>
              <Typography sx={{textAlign:'left'}}>This year</Typography>
            </CardContent>
          </Box>
        </Card>
        <Card sx={{display:'flex',
          alignItems:'center',
          justifyContent:'center',
          gap:2,borderWidth:'2px',
          borderColor:theme.palette.primary.main,
          borderRadius:'20px',
          my:3,px:2,}}>
          <Box>
            <CardContent>
              <Typography sx={{textAlign:'left'}}>How was your experience at our clinics?</Typography>
              <Button onClick={handleOpenDialog}
              sx={{textAlign:'left',fontWeight:'600',fontSize:'17px',color:"black"}}>
                Tell Us Your Story
                <ArrowCircleRightOutlinedIcon sx={{mx:1,fontSize:'28px'}}/>
              </Button>
            </CardContent>
          </Box>
        </Card>
        {/* <Card sx={{display:'flex',
          alignItems:'center',
          justifyContent:'center',
          gap:2,borderWidth:'2px',
          borderColor:theme.palette.primary.main,
          borderRadius:'20px',
          my:3,px:2,}}>
          <EventOutlinedIcon sx={{backgroundColor:theme.palette.primary.main,
            color:'white',borderRadius:'50%',width:'40px',height:'40px',p:1}}/>
          <Box>
            <CardContent>
              <Typography sx={{textAlign:'left'}}>Pending Results</Typography>
              <Typography sx={{textAlign:'left',fontWeight:'600',fontSize:'20px'}}>1 Report</Typography>
              <Typography sx={{textAlign:'left'}}>Blood work analysis</Typography>
            </CardContent>
          </Box>
        </Card> */}
      </Box>
    </Box>
    <Box sx={{mx:5,my:10,}}>
      <Typography variant="h4" fontWeight="bold" sx={{textAlign:'left'}}>
        Upcoming Visits
      </Typography>
      <VisitsCard upcomingVisits={upcomingVisits}/>
    </Box>
    <Box sx={{mx:5,my:10}}>
      <Typography variant="h4" fontWeight="bold" sx={{textAlign:'left'}}>
        Visit History
      </Typography>
      <VisitHistoryCard visitHistory={visitHistory}/>
    </Box>
    {/* Patient Story Dialog */}
    <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
      <DialogTitle sx={{fontWeight:'700'}}>
        Your Story :
      </DialogTitle>
      <DialogContent>
        <TextField placeholder="Write your story here"
        value={patientStory.story}
        onChange={handleOnChange("story")}
        error={!patientStory.story}
        helperText={"story is required,you must enter your story before auload"}
        type="text" multiline
        sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
      </DialogContent>
      <DialogActions>
        <Button sx={{color:theme.palette.primary.main,fontWeight:'bold'}} 
        onClick={handleOnSubmit}>
          Upload
        </Button>
      </DialogActions>
    </Dialog>
    </>
  )
};

export default PatientAppointments;