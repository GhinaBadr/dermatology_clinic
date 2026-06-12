import React ,{useState} from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import { Typography, Container, Paper, Button, Box, LinearProgress, Grid, Card, Divider, Alert } from "@mui/material";
import Fade from "@mui/material/Fade";
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import theme from "../theme/theme";

const ChoosingSkincareRoutine = () => {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState([]);
  const [history, setHistory] = useState([]);

  
  const questions = [
    {
      q: "What is your primary skin concern?",
      options: [
        { text: "Acne & Blackheads", value: "acne" },
        { text: "Dark Spots & Pigmentation", value: "brightening" },
        { text: "Dryness & Dullness", value: "hydration" },
        { text: "Wrinkles & Fine Lines", value: "aging" },
      ],
    },
    {
      q: "Is your skin sensitive to fragrances or strong products?",
      options: [
        { text: "Yes, very sensitive", value: "sensitive" },
        { text: "No, it can handle most products", value: "normal" },
      ],
    },
    {
      q: "How many steps do you prefer in your routine?",
      options: [
        { text: "Minimalist (Quick 3 steps)", value: "minimalist" },
        { text: "Maximalist (Advanced 5+ steps)", value: "maximalist" },
      ],
    },
  ];

  
  const routines = {
    acne: {
      title: "Clarifying & Acne-Fighting Routine",
      am: ["Gentle Foaming Cleanser", "Niacinamide Serum", "Oil-Free Moisturizer", "Matte Sunscreen (SPF)"],
      pm: ["Oil Cleanser (Double Cleanse)", "Salicylic Acid Wash", "Spot Treatment", "Lightweight Moisturizer"]
    },
    brightening: {
      title: "Glow & Even Tone Routine",
      am: ["Gentle Cleanser", "Vitamin C Serum", "Radiance Moisturizer", "Daily Sunscreen (SPF)"],
      pm: ["Facial Wash", "Alpha Arbutin or Kojic Acid Serum", "Hydrating Night Cream"]
    },
    hydration: {
      title: "Deep Hydration Routine",
      am: ["Creamy Cleanser", "Hyaluronic Acid Serum", "Rich Moisturizer", "Hydrating Sunscreen"],
      pm: ["Cleansing Milk", "Hyaluronic Acid Serum", "Face Oil (Optional)", "Intensive Night Cream"]
    },
    aging: {
      title: "Youthful & Regenerating Routine",
      am: ["Gentle Cleanser", "Peptide Serum", "Firming Cream", "High Protection Sunscreen (SPF 50+)"],
      pm: ["Cleanser", "Retinol Cream (Start low concentration)", "Eye Cream", "Barrier Repair Cream"]
    }
};

  const handleAnswer = (val) => {
    setHistory([...history, selections]);
    setSelections([...selections, val]);
    setStep(step + 1);
  };

  const goBack = () => {
    if (step > 0) {
      setSelections(history[history.length - 1]);
      setHistory(history.slice(0, -1));
      setStep(step - 1);
    }
  };

  const getFinalRoutine = () => {
    const mainGoal = selections[0]; 
    return routines[mainGoal] || routines.hydration;
  };

  const result = step >= questions.length ? getFinalRoutine() : null;
    return(
        <>
        <PatientNavBar/>
        <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
        <Paper elevation={10} 
        sx={{
            p:4,
            mb: 4,
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            borderRadius: "70px 20px",
            textAlign: "center",}}>
          
          {step < questions.length ? (
            <Fade in={true}>
              <Box textAlign="center">
                <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold", color: theme.palette.primary.main  }}>
                  Personalized Routine Finder
                </Typography>
                <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
                  Answer a few questions to design your perfect skin regimen.
                </Typography>

                <LinearProgress 
                  variant="determinate" 
                  value={(step / questions.length) * 100} 
                  sx={{mb: 4, height: 8, borderRadius: 4, bgcolor: "#fce4ec", "& .MuiLinearProgress-bar": { bgcolor: theme.palette.primary.main } }} 
                />

                <Typography variant="h5" sx={{ mb: 4, fontWeight: "500",textAlign:'left' }}>
                  {questions[step].q}
                </Typography>

                <Grid container spacing={2}>
                  {questions[step].options.map((opt, index) => (
                    <Grid item xs={12} sm={6} key={index} >
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => handleAnswer(opt.value)}
                        sx={{ 
                          py: 2, borderRadius: "15px",
                          borderColor: theme.palette.primary.main ,
                          color: theme.palette.primary.main ,
                          "&:hover": { bgcolor: "#fce4ec", borderColor: theme.palette.primary.main }
                        }}
                      >
                        {opt.text}
                      </Button>
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ mt: 5, display: "flex", justifyContent: "space-between" }}>
                  <Button onClick={goBack} disabled={step === 0} sx={{ color: "#999" }}>Back</Button>
                  <Typography variant="caption" sx={{ color: "#999" }}>Question {step + 1} of {questions.length}</Typography>
                </Box>
              </Box>
            </Fade>
          ) : (
            <Fade in={true}>
              <Box sx={{px:2,py:5}}>
                <Typography variant="h4" textAlign="center" sx={{ color: theme.palette.primary.main, fontWeight: "bold", mb: 4,textAlign:'left' }}>
                   Your Custom Routine  {result.title}
                </Typography>

                <Grid container spacing={4}>
                  {/* الروتين الصباحي */}
                  <Grid item xs={12} md={6}>
                    <Card sx={{ p: 3, borderRadius: "20px", bgcolor: "#fff9c4", height: '100%' }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <LightModeIcon sx={{ color: "#fbc02d", mr: 1 }} />
                        <Typography variant="h6" fontWeight="bold">AM Routine</Typography>
                      </Box>
                      <Divider sx={{ mb: 2 }} />
                      {result.am.map((item, i) => (
                        <Typography key={i} sx={{ mb: 1.5, display: 'flex', alignItems: 'center' }}>
                          <Box component="span" sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: theme.palette.primary.main, color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 12, mr: 1.5 }}>{i+1}</Box>
                          {item}
                        </Typography>
                      ))}
                    </Card>
                  </Grid>

                  {/* الروتين المسائي */}
                  <Grid item xs={12} md={6}>
                    <Card sx={{ p: 3, borderRadius: "20px", bgcolor: theme.palette.secondary.light, height: '100%' }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <DarkModeIcon sx={{ color: theme.palette.secondary.dark, mr: 1 }} />
                        <Typography variant="h6" fontWeight="bold">PM Routine</Typography>
                      </Box>
                      <Divider sx={{ mb: 2 }} />
                      {result.pm.map((item, i) => (
                        <Typography key={i} sx={{ mb: 1.5, display: 'flex', alignItems: 'center' }}>
                          <Box component="span" sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: theme.palette.primary.dark, color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 12, mr: 1.5 }}>{i+1}</Box>
                          {item}
                        </Typography>
                      ))}
                    </Card>
                  </Grid>
                </Grid>

                {selections.includes("sensitive") && (
                  <Alert severity="info" 
                  sx={{ mt: 4, 
                  borderRadius: "15px", 
                  textAlign:'left',
                  color:theme.palette.primary.main,
                  backgroundColor:theme.palette.secondary.main,
                  '& .MuiAlert-icon': {color: theme.palette.primary.main,}, }}>
                    Note: Since your skin is sensitive, avoid products containing alcohol or strong synthetic fragrances. Always patch test new products.
                  </Alert>
                )}

                <Box textAlign="center" mt={5}>
                  <Button 
                    variant="contained" 
                    size="large"
                    onClick={() => setStep(0)} 
                    sx={{ bgcolor: theme.palette.primary.main, borderRadius: "30px",px: 6,
                     "&:hover": { backgroundColor: theme.palette.primary.dark }, }}>
                    Redesign Routine
                  </Button>
                </Box>
              </Box>
            </Fade>
          )}
        </Paper>
      </Container>
        </>
    );
};

export  default ChoosingSkincareRoutine;