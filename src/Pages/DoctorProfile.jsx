import React, { useState, useEffect} from "react";
import { useNavigate } from "react-router";
import { Box, Button, Typography, Dialog, DialogTitle, TextField, MenuItem, DialogContent  } from "@mui/material";
import { useParams } from "react-router-dom";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import BookAppointmentCard from "../Components/Cards/BookAppointmentCard";
import doctor1 from "../assets/images/doctor1.jpg"
import doctor2 from "../assets/images/doctor2.jpg"
import doctor3 from "../assets/images/doctor3.jpg"
import doctor4 from "../assets/images/doctor4.jpg"
import theme from "../theme/theme";
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import HistoryEduOutlinedIcon from '@mui/icons-material/HistoryEduOutlined';
import StarsOutlinedIcon from '@mui/icons-material/StarsOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import CircleIcon from '@mui/icons-material/Circle';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';

const DoctorProfile = () => {
    const [doctors,setDoctors] = useState([
           {
            id:1,
            photo:doctor1,
            name:'Dr. Alana Ray',
            phone:'0994749870',
            email:'dr.ray@gamil.com',
            position:'Chief Dermatologist',
            yearsOfExperience:'15+',
            clinicHours:[
                ['monday:','9:00 AM - 5:00 PM'],
                ['wednesday:','9:00 AM - 5:00 PM'],
                ['thursday:','10:00 AM - 6:00 PM'],],
            education:[
                ['MD, Dermatology','Harvard Medical School','2008'],
                ['Residency','Johns Hopkins Hospital','2008 - 2012'],
                ['Board Certification','American Board of Dermatology','2012'],
            ],
            starRating:'4.9',
            patientReviews:['"Dr. Ray is simply the best. She took the time to explain my rosacea triggers and the laser treatment was quick and effective. Highly recommend!"','"Professional, kind, and incredibly knowledgeable. The clinic is beautiful and the staff made me feel very welcome from the moment I walked in."'],
            patientsNumber:'5k+',
            clinicalExpertise:['Cosmetic Injectables','Laser Resurfacing','Acne Scar Treatmen','Chemical Peels','Skin Cancer Screening'],
            description:'Specializing in cosmetic dermatology and non-invasive rejuvenation techniques with over 15 years of experience.',
            professionalBiography:['Dr. Ray graduated with honors from Harvard Medical School and completed her dermatology residency at Johns Hopkins Hospital, where she served as Chief Resident during her final year. Following her residency, she completed a prestigious fellowship in Mohs Micrographic Surgery and Cosmetic Dermatology in New York City.','With over 15 years of clinical practice, Dr. Ray has been recognized as a "Top Doctor" by multiple national publications. She actively contributes to dermatological research and frequently speaks at international conferences about advancements in laser therapy and anti-aging treatments.','Her philosophy centers on "graceful aging" – focusing on skin health and subtle enhancements rather than drastic changes. She believes that every patient`s skin tells a story, and her goal is to make that story one of confidence and vitality. Dr. Ray is particularly known for her gentle touch and ability to create customized skincare regimens that fit into busy lifestyles.']
            },
            {
            id:2,
            photo:doctor3,
            name:'Dr. James Chen',
            phone:'0992449889',
            email:'dr.chen@gamil.com',
            position:'Pediatric Dermatology',
            yearsOfExperience:'5',
            clinicHours:[ ['Tuesday:','9:00 AM - 4:00 PM'], ['Thursday:','9:00 AM - 3:00 PM'], ['Saturday:','10:00 AM - 2:00 PM'], ], education:[ ['MD, Dermatology','Stanford University','2015'], ['Residency','Stanford Hospital','2015 - 2019'], ['Board Certification','American Board of Dermatology','2019'], ],
            education:[ ['MD, Dermatology','Stanford University','2015'], ['Residency','Stanford Hospital','2015 - 2019'], ['Board Certification','American Board of Dermatology','2019'], ],
            starRating:'3.9',
            patientReviews:[ '"Dr. Chen was very gentle with my child and explained everything clearly."', '"He helped us manage eczema effectively with minimal disruption to school life."' ],
            patientsNumber:'1k+',
            clinicalExpertise: [ 'Eczema Management', 'Psoriasis in Children', 'Birthmark Evaluation', 'Pediatric Acne', 'Allergic Skin Reactions' ],
            description:'Dedicated to treating skin conditions in children and adolescents with a gentle, family-focused approach.',
            professionalBiography: [ 'Dr. Chen earned his medical degree from Stanford University and completed his residency in dermatology with a focus on pediatric cases.', 'He has published several papers on childhood eczema and the psychological impact of visible skin conditions.', 'Known for his compassionate care, Dr. Chen works closely with families to create treatment plans that are effective yet minimally disruptive to children’s daily lives.' ]
            },
            {
            id:3,
            photo:doctor2,
            name:'Dr. Sarah Miller',
            phone:'0988783321',
            email:'dr.miller@gamil.com',
            position:'Mohs Surgeon',
            yearsOfExperience:'10',
            clinicHours:[ ['Monday:','8:00 AM - 4:00 PM'], ['Wednesday:','10:00 AM - 6:00 PM'], ['Friday:','9:00 AM - 3:00 PM'], ],
            education:[ ['MD, Dermatology','UCLA','2010'], ['Residency','UCLA Medical Center','2010 - 2014'], ['Fellowship','Mayo Clinic, Mohs Surgery','2014 - 2016'], ],
            starRating:'4.8',
            patientReviews:[ '"Dr. Miller performed my Mohs surgery with great skill and minimal scarring."', '"She explained every step and made me feel comfortable throughout the process."' ],
            patientsNumber:'4k+',
            clinicalExpertise: [ 'Mohs Micrographic Surgery', 'Skin Cancer Reconstruction', 'Basal Cell Carcinoma', 'Squamous Cell Carcinoma', 'Melanoma Management' ],
            description:'Expert in skin cancer treatment and reconstructive surgery, ensuring the best medical and cosmetic outcomes.',
            professionalBiography: [ 'Dr. Miller completed her medical training at UCLA and pursued a fellowship in Mohs Surgery at the Mayo Clinic.', 'She has successfully performed thousands of Mohs procedures with high cure rates and excellent cosmetic results.', 'Her research focuses on improving surgical techniques to minimize scarring and enhance patient recovery.' ]
            },
            {
            id:4,
            photo:doctor4,
            name:'Dr. Mark Sloan',
            phone:'0912346789',
            email:'dr.sloan@gamil.com',
            position:'Mohs Surgeon',
            yearsOfExperience:'10',
            clinicHours:[ ['Tuesday:','9:00 AM - 5:00 PM'], ['Thursday:','9:00 AM - 5:00 PM'], ['Friday:','8:00 AM - 2:00 PM'], ],
            education:[ ['MD, Dermatology','University of Michigan','2009'], ['Residency','NYU Medical Center','2009 - 2013'], ['Board Certification','American Board of Dermatology','2013'], ],
            starRating:'4.8',
            patientReviews:[ '"Dr. Sloan is meticulous and caring. My surgery went smoothly and recovery was fast."', '"He is very approachable and answered all my questions patiently."' ],
            patientsNumber:'1k+',
            clinicalExpertise: [ 'Mohs Micrographic Surgery', 'Reconstructive Dermatologic Surgery', 'Skin Cancer Diagnosis', 'High-Risk Tumor Management', 'Post-Surgical Cosmetic Repair' ],
            description:'Expert in skin cancer treatment and reconstructive surgery, ensuring the best medical and cosmetic outcomes.',
            professionalBiography: [ 'Dr. Sloan trained at the University of Michigan Medical School and completed his dermatology residency at NYU.', 'He is recognized for his meticulous surgical skills and dedication to patient-centered care.', 'Dr. Sloan regularly lectures on advanced Mohs techniques and is involved in mentoring young dermatologists.' ]
            },
    ]);

    const { id } = useParams();

    const navigate = useNavigate();

    const doctor = doctors.find((doctor) => doctor.id === parseInt(id));

    const HandleGoToDoctors = () => {
        navigate('/Doctors')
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

   
    return (
        <>
        <PatientNavBar/>
        <Box sx={{my:2,mx:5,textAlign:'left'}}>
            <Button 
            onClick={HandleGoToDoctors}
            variant="text" 
            sx={{color:'GrayText',
            fontWeight:'700',
            textAlign:'left',
            "&:hover":{color:theme.palette.primary.main}}}>
                <ArrowBackOutlinedIcon sx={{color:'GrayText',"&:hover":{color:theme.palette.primary.main}}}/>
                Back To Our Doctors
            </Button>
        </Box>
        <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
            borderRadius:'20px',
            mx:5,p:5,
            display:'flex',gap:5}}>
                <Box 
                component="img"
                src={doctor.photo}
                sx={{borderRadius:'10px',width:'500px',"&:hover":{zoom:1.01}}}/>
                <Box>
                    <Box sx={{display:'flex',gap:3}}>
                        <Typography sx={{color:theme.palette.primary.main,
                            py:'2px',px:2,
                            backgroundColor:theme.palette.secondary.main,
                            borderRadius:'20px',
                            fontSize:'12px',
                            fontWeight:'700'}}>
                            {doctor.position}
                        </Typography>
                        <Typography sx={{color:'green',
                            backgroundColor:'#c6efcfff',
                            borderRadius:'20px',
                            py:'2px',px:2,
                            fontSize:'12px',
                            fontWeight:'700'}}>
                            Accepting New Patients
                        </Typography>
                    </Box>
                    <Typography variant="h3" 
                    sx={{textAlign:'left',fontWeight:'900',color:'#090909ff',my:3}}>
                        {doctor.name}
                    </Typography>
                    <Typography sx={{textAlign:'left',
                        color:'GrayText',
                        display:'flex',
                        alignItems:'center',
                        gap:1}}>
                        <VerifiedOutlinedIcon sx={{color:theme.palette.primary.main}}/>
                        Board Certified Dermatologist
                    </Typography>
                    <Box sx={{display:'flex',
                        justifyContent:'space-between',
                        boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
                        borderRadius:'10px',
                        my:3,py:2,px:4}}>
                        <Box sx={{display:'flex',alignItems:'flex-start',flexDirection:'column'}}>
                            <Typography variant="h4"
                            sx={{fontWeight:'900',color:'#090909ff'}}>
                                {doctor.yearsOfExperience}
                            </Typography>
                            <Typography sx={{color:'GrayText'}}>
                                Years Exp.
                            </Typography>
                        </Box>
                        <Box sx={{display:'flex',alignItems:'flex-start',flexDirection:'column'}}>
                            <Typography variant="h4" 
                            sx={{fontWeight:'900',color:'#090909ff'}}>
                                {doctor.patientsNumber}
                            </Typography>
                            <Typography sx={{color:'GrayText'}}>
                                Patients
                            </Typography>
                        </Box>
                        <Box sx={{display:'flex',alignItems:'flex-start',flexDirection:'column'}}>
                            <Typography variant="h4"
                            sx={{fontWeight:'900',
                            color:'#090909ff',
                            display:'flex',
                            alignItems:'center'}}>
                                {doctor.starRating}
                                <StarBorderOutlinedIcon sx={{fontSize:'30px',color:'gold'}}/>
                            </Typography>
                            <Typography sx={{color:'GrayText'}}>
                                star Rating
                            </Typography>
                        </Box>
                    </Box>
                    <Typography sx={{textAlign:'left',color:'GrayText'}}>
                        {doctor.description}
                    </Typography>
                    <Box sx={{display:'flex',gap:5,mt:4}}>
                        <Button 
                        onClick={() => handleOpenDialog({doctor})}
                        size="medium" 
                        variant="contained"
                        sx={{backgroundColor: theme.palette.primary.main,
                            px:5,
                            borderRadius: '20px',
                            fontWeight:'900',
                            boxShadow:'0 4px 12px rgb(253, 206, 149)',
                            "&:hover":{scale:1.1,
                            boxShadow:'0 8px 24px rgb(254, 202, 138)',
                            backgroundColor:theme.palette.primary.main}}}>
                                Book Appointment
                        </Button>
                        <Button 
                        size="medium" 
                        variant="outlined"
                        sx={{color:'black',
                            borderColor:'#b5b4b9ff',
                            px:5,
                            borderRadius: '20px',
                            boxShadow:'0 4px 12px rgb(253, 206, 149)',}}>
                                View Credentials
                        </Button>     
                    </Box>
                </Box>
        </Box>
        <Box sx={{ mx:5,display:'flex',gap:5,my:5}}>
                <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
                    borderRadius:'20px',
                    p:5,
                    maxWidth:'780px'}}>
                        <Typography variant="h5" 
                        sx={{fontWeight:'900',
                            textAlign:'left',
                            display:'flex',
                            gap:1,
                            alignItems:'center',
                            mb:3}}>
                            <HistoryEduOutlinedIcon sx={{fontSize:'40px',
                                color:theme.palette.primary.main,
                                backgroundColor:theme.palette.secondary.main,
                                borderRadius:'50%',
                                p:1,}}/>
                            Professional Biography
                        </Typography>
                        {doctor.professionalBiography.map((section)=>(
                            <Typography sx={{color:'GrayText',textAlign:'left',mb:2}}>
                                {section}
                            </Typography>
                        ))}

                    </Box>
                    <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
                        borderRadius:'20px',
                        backgroundColor:theme.palette.primary.main,
                        display:'flex',
                        flexDirection:'column',
                        justifyContent:'space-evenly',
                        flexGrow:1,
                        p:5,}}>
                            <Typography variant="h5"
                            sx={{color:'white',display:'flex',alignItems:'center',gap:1,mb:3}}>
                                <StarsOutlinedIcon sx={{fontSize:'28px'}}/>
                                Clinical Expertise
                            </Typography>
                            {doctor.clinicalExpertise.map((expertise)=>(
                                <Typography variant="h6"
                                sx={{color:'white',display:'flex',alignItems:'center',gap:1,}}>
                                    <CheckCircleOutlineOutlinedIcon />
                                    {expertise}
                                </Typography>
                            ))}
                        </Box>
        </Box>
        <Box sx={{ mx:5,display:'flex',gap:5,my:5}}>
            <Box sx={{display:'flex',flexDirection:'column',gap:5}}>
               <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',borderRadius:'20px',p:5}}>
                <Typography variant="h5" 
                sx={{fontWeight:'800',textAlign:'left',display:'flex',alignItems:'center',gap:1,pb:2}}>
                    <AccessTimeOutlinedIcon sx={{color:theme.palette.primary.main,fontSize:'30px'}}/>
                    Clinic Hours
                </Typography>
                {doctor.clinicHours.map((clinchour)=>(
                    <Box sx={{display:'flex',alignItems:'center',gap:10,justifyContent:'space-between',py:1}}>
                    <Typography sx={{textAlign:'left',fontWeight:'800',color:'GrayText'}}>
                        {clinchour[0]}
                    </Typography>
                    <Typography sx={{textAlign:'left',fontWeight:'800'}}>
                        {clinchour[1]}
                    </Typography>
                    </Box>
                ))}
               </Box>
            <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',borderRadius:'20px',p:5}}>
                <Box sx={{display:'flex',
                        justifyContent:'space-between',
                        mb:5}}>
                        <Box sx={{display:'flex',alignItems:'flex-start',flexDirection:'column'}}>
                            <Typography variant="h4"
                            sx={{fontWeight:'900',color:'#090909ff'}}>
                                {doctor.yearsOfExperience}
                            </Typography>
                            <Typography sx={{color:'GrayText'}}>
                                Years Exp.
                            </Typography>
                        </Box>
                        <Box sx={{display:'flex',alignItems:'flex-start',flexDirection:'column'}}>
                            <Typography variant="h4" 
                            sx={{fontWeight:'900',color:'#090909ff'}}>
                                {doctor.patientsNumber}
                            </Typography>
                            <Typography sx={{color:'GrayText'}}>
                                Patients
                            </Typography>
                        </Box>
                        <Box sx={{display:'flex',alignItems:'flex-start',flexDirection:'column'}}>
                            <Typography variant="h4"
                            sx={{fontWeight:'900',
                            color:'#090909ff',
                            display:'flex',
                            alignItems:'center'}}>
                                {doctor.starRating}
                                <StarBorderOutlinedIcon sx={{fontSize:'30px',color:'gold'}}/>
                            </Typography>
                            <Typography sx={{color:'GrayText'}}>
                                star Rating
                            </Typography>
                        </Box>
                </Box>
                <Typography sx={{textAlign:'left',fontSize:'16px',fontWeight:'550',color:theme.palette.primary.main}}>
                    {doctor.name} Accepting New Patients, Call today to schedule your appointment
                </Typography>
            </Box>
            </Box>
            <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
                borderRadius:'20px',
                p:5,
                minWidthwidth:'400px',
                width:'400px'}}>
                <Typography variant="h5"
                sx={{fontWeight:'800',textAlign:'left',display:'flex',alignItems:'center',gap:2,pb:2}}>
                    <SchoolOutlinedIcon sx={{color:theme.palette.primary.main,fontSize:'36px',mb:2}}/>
                    Education & Certs
                </Typography>
                {doctor.education.map((cert)=>(
                    <Box sx={{display:'flex',alignItems:'start',gap:1,mb:5}}>
                        <CircleIcon sx={{color:theme.palette.primary.main,fontSize:'14px'}}/>
                        <>
                        <Box>
                            <Typography sx={{textAlign:'left',fontWeight:'800'}}>
                                {cert[0]}
                            </Typography>
                            <Typography sx={{textAlign:'left',color:'GrayText'}}>
                                {cert[1]}
                            </Typography>
                            <Typography sx={{textAlign:'left',color:theme.palette.primary.main,fontWeight:'600'}}>
                                {cert[2]}
                            </Typography>
                        </Box>
                        </>
                    </Box>
                ))}
            </Box>
            <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',borderRadius:'20px',p:5}}>
                <Typography variant="h5"
                sx={{fontWeight:'800',display:'flex',alignItems:'center',gap:1,mb:5}}>
                    <ThumbUpOutlinedIcon sx={{color:theme.palette.primary.main,
                        backgroundColor:theme.palette.secondary.main,
                        borderRadius:'50%',
                        p:1,
                        fontSize:'40px'}}/>
                    Patient Reviews
                </Typography>
                {doctor.patientReviews.map((review)=>(
                    <>
                    <Box sx={{maxWidth:'400px',
                        backgroundColor:'#eff0f1ff',
                        p:2,my:2,
                        borderRadius:'35px'}}>
                        <Box sx={{display:'flex',gap:1,mb:2}}>
                            <StarBorderOutlinedIcon sx={{color:'gold',}}/> 
                            <StarBorderOutlinedIcon sx={{color:'gold',}}/>
                            <StarBorderOutlinedIcon sx={{color:'gold',}}/>
                            <StarBorderOutlinedIcon sx={{color:'gold',}}/>
                            <StarBorderOutlinedIcon sx={{color:'gold',}}/>
                        </Box>
                        <Typography sx={{textAlign:'left',}}>
                            {review}
                        </Typography>
                    </Box>
                    </>
                ))}
            </Box>
        </Box>
        <Box sx={{boxShadow:'0 8px 24px rgba(2, 22, 53, 0.25)',
            borderRadius:'20px',
            mx:5,p:5,
            display:'flex',gap:7,justifyContent:"space-between"}}>
                <Box>
                    <Typography sx={{color:theme.palette.primary.main,
                    backgroundColor:theme.palette.secondary.main,
                    maxWidth:'200px',
                    borderRadius:'20px',
                    fontSize:'16px',
                    fontWeight:'800'}}>
                        Priority Access
                    </Typography>
                    <Typography variant="h4"
                    sx={{fontWeight:'900',textAlign:'left',my:2}}>
                        Schedule Your Visit with {doctor.name}
                    </Typography>
                    <Typography  variant="h6"
                    sx={{color:'GrayText',textAlign:'left',mb:5}}>
                        Don’t wait for tomorrow to feel your best—start your journey today and let {doctor.name} help you uncover the glow that’s been waiting beneath the surface.
                    </Typography>
                    {/* <Typography variant="h6"
                    sx={{color:'GrayText',textAlign:'left'}}>
                        Ready to reveal your best skin? Fill out the form to request an appointment.
                    </Typography> */}
                    <Box sx={{display:'flex',alignItems:'center',gap:2,my:3}}>
                        <LocalPhoneOutlinedIcon sx={{fontSize:'46px',
                        color:theme.palette.primary.main,
                        backgroundColor:theme.palette.secondary.main,
                        borderRadius:'50%',
                        p:1,}}/>
                        <Box>
                            <Typography sx={{textAlign:'left',color:'GrayText'}}>
                                Direct Line
                            </Typography>
                            <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                                {doctor.phone}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{display:'flex',alignItems:'center',gap:2,my:3}}>
                        <EmailOutlinedIcon sx={{fontSize:'46px',
                        color:theme.palette.primary.main,
                        backgroundColor:theme.palette.secondary.main,
                        borderRadius:'50%',
                        p:1,}} />
                        <Box>
                            <Typography sx={{textAlign:'left',color:'GrayText'}}>
                                Email
                            </Typography>
                            <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                                {doctor.email}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{display:'flex',alignItems:'center',gap:2,my:3}}>
                        <WhatsAppIcon sx={{fontSize:'46px',
                        color:theme.palette.primary.main,
                        backgroundColor:theme.palette.secondary.main,
                        borderRadius:'50%',
                        p:1,}} />
                        <Box>
                            <Typography sx={{textAlign:'left',color:'GrayText'}}>
                                WhatsApp
                            </Typography>
                            <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                                {doctor.phone}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{display:'flex',alignItems:'center',gap:2,my:3}}>
                        <FacebookOutlinedIcon sx={{fontSize:'46px',
                        color:theme.palette.primary.main,
                        backgroundColor:theme.palette.secondary.main,
                        borderRadius:'50%',
                        p:1,}} />
                        <Box>
                            <Typography sx={{textAlign:'left',color:'GrayText'}}>
                                Facebook
                            </Typography>
                            <Typography sx={{fontWeight:'800',textAlign:'left'}}>
                                {doctor.name}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <BookAppointmentCard doctor={doctor}/>
        </Box>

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
                    disabled={!AppointmentFormData.date || filteredTimes.length === 0}  
                    sx={{width:210, '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}>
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
        </>
    );
};

export default DoctorProfile;