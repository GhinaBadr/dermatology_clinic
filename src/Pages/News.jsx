import React, { useState } from "react";
import { useNavigate } from "react-router";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Box, Typography, TextField, Button } from "@mui/material";
import theme from "../theme/theme";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import news1 from '../assets/images/news1.jpg';
import news2 from '../assets/images/news2.jpg';
import news3 from '../assets/images/news3.jpg';
import news4 from '../assets/images/news4.jpg';
import NewsCard from "../Components/Cards/NewsCard";

const News = () => {
    const [news, setNews] = useState([
        {
            id:1,
            title:'Are lip filler injection safe?',
            content:'Lip fillers are generally considered safe when performed by experienced, qualified professionals using FDA-approved,, typically hyaluronic acid (HA) based products. ',
            image:news1,
            date:'19 hours ago',
        },
        {
            id:2,
            title:'Are botox injections safe?',
            content:'Botox injections are generally considered safe when performed by a licensed and experienced healthcare professional using FDA-approved products.',
            image:news2,
            date:'18 hours ago',
        },
        {
            id:3,
            title:'Is Botox harmful over time?',
            content:' Botox is not considered harmful over the long term when administered by a licensed professional.While not "harmful" in a toxic sense, consistent use over many years does lead to certain physical changes',
            image:news3,
            date:'1 day ago',
        },
        {
            id:4,
            title:'What are some of the dangers of Botox?',
            content:'Botox (botulinum toxin) is generally safe, but carries risks including temporary muscle weakness, drooping eyelids/eyebrows, bruising, headache, and flu-like symptoms.',
            image:news4,
            date:'10 hours ago',
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredNews = news.filter(news =>
        news.title.toLowerCase().includes(searchTerm.toLowerCase())  ||
        news.content.toLowerCase().includes(searchTerm.toLowerCase())   
    );

    const navigate = useNavigate();

    const HandleGoToInstructions = () => {
      navigate('/Instructions')
    };

    return(
        <>
        <PatientNavBar/>
        <Box sx={{my:5,mx:5}}>
            <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <TextField 
                    size="small"
                    label="Search"
                    variant="outlined"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                    <Button onClick={HandleGoToInstructions} sx={{color:theme.palette.primary.main}}>
                        Go to instructions 
                        <ArrowRightAltIcon sx={{fontSize:'28px'}}/>
                    </Button>
            </Box>
            <NewsCard filteredNews={filteredNews}/>
        </Box>
        </>
    );
};

export default News;