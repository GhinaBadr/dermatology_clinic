import React, { useState } from "react";
import PatientNavBar from "../Components/NavBars/PatientNavBar";
import {Typography, Container, Paper, Button, Box, Grid, Card, Divider, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import Fade from "@mui/material/Fade";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ReplayIcon from '@mui/icons-material/Replay';
import theme from "../theme/theme";

const SkinTypeIdentification = () => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ dry: 0, normal: 0, combo: 0, oily: 0 });

  const questions = [
    {
      q: "How does your skin look 3 hours after washing it?",
      options: [
        { text: "Dry", points: { dry: 2 } },
        { text: "Normal", points: { normal: 2 } },
        { text: "Combination", points: { combo: 2 } },
        { text: "Oily", points: { oily: 2 } },
      ],
    },
    {
      q: "Do you feel any tightness or dryness after washing?",
      options: [
        { text: "Yes", points: { dry: 2 } },
        { text: "No", points: { normal: 1, oily: 1 } },
        { text: "Sometimes", points: { combo: 1 } },
      ],
    },
    {
      q: "How does your skin react to new products?",
      options: [
        { text: "No reaction", points: { normal: 2 } },
        { text: "Reddens easily", points: { dry: 1, combo: 1 } },
        { text: "Very sensitive", points: { dry: 2 } },
      ],
    },
    {
      q: "How do the pores look in most areas of your face?",
      options: [
        { text: "Almost invisible", points: { dry: 2, normal: 1 } },
        { text: "Medium/Visible", points: { normal: 2 } },
        { text: "Large and clear", points: { oily: 2, combo: 1 } },
      ],
    },
    {
      q: "Do you experience breakouts or acne?",
      options: [
        { text: "Rarely", points: { normal: 2 } },
        { text: "Sometimes", points: { combo: 1 } },
        { text: "Frequently", points: { oily: 2 } },
      ],
    },
    {
      q: "How does your skin feel during winter?",
      options: [
        { text: "Very dry", points: { dry: 2 } },
        { text: "Doesn't change much", points: { normal: 2 } },
        { text: "Slightly dry", points: { combo: 1 } },
      ],
    },
    {
      q: "How does your skin feel during summer?",
      options: [
        { text: "Sweaty and shiny quickly", points: { oily: 2 } },
        { text: "Stays normal", points: { normal: 2 } },
        { text: "Shiny in the T-zone only", points: { combo: 2 } },
      ],
    },
    {
      q: "Do you need to moisturize your skin more than once a day?",
      options: [
        { text: "Yes", points: { dry: 2 } },
        { text: "No", points: { oily: 1, normal: 1 } },
        { text: "Sometimes", points: { combo: 1 } },
      ],
    },
    {
      q: "What is the usual texture of your skin?",
      options: [
        { text: "Rough or flaky", points: { dry: 2 } },
        { text: "Smooth and comfortable", points: { normal: 2 } },
        { text: "Oily in some areas, dry in others", points: { combo: 2 } },
        { text: "Oily and shiny", points: { oily: 2 } },
      ],
    },
    {
      q: "How does your skin react to the sun?",
      options: [
        { text: "Burns easily", points: { dry: 1, combo: 1 } },
        { text: "Reddens slightly then calms down", points: { normal: 2 } },
        { text: "Rarely affected", points: { oily: 2 } },
      ],
    },
  ];

  const tips = {
    oily: {
      title: "Oily Skin",
      advice: ["Use a gentle cleanser", "Avoid heavy oils", "Use a lightweight, oil-free moisturizer"],
      color: "#2E7D32"
    },
    dry: {
      title: "Dry Skin",
      advice: ["Use a rich, nourishing moisturizer", "Avoid harsh cleansers", "Drink plenty of water"],
      color: "#1976D2"
    },
    combo: {
      title: "Combination Skin",
      advice: ["Moisturize dry areas specifically", "Use lightweight products in the T-zone", "Balance with a pH-neutral toner"],
      color: "#ED6C02"
    },
    normal: {
      title: "Normal Skin",
      advice: ["Maintain a simple routine", "Use sunscreen daily", "Stay hydrated"],
      color: "#9C27B0"
    }
  };

  const handleAnswer = (points) => {
    const newScores = { ...scores };
    for (let type in points) {
      newScores[type] += points[type];
    }
    setScores(newScores);
    setStep(step + 1);
  };

  const resetQuiz = () => {
    setStep(0);
    setScores({ dry: 0, normal: 0, combo: 0, oily: 0 });
  };

  const getSkinType = () => {
    return Object.keys(scores).reduce((a, b) => (scores[a] > scores[b] ? a : b));
  };

  const resultType = step >= questions.length ? getSkinType() : null;
  const resultData = resultType ? tips[resultType] : null;

  return (
    <>
      <PatientNavBar />
      <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
        <Paper 
          elevation={10} 
          sx={{
            p: 4,
            mb: 4,
            boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
            borderRadius: "40px 10px",
            textAlign: "center",
          }}
        >
          {step < questions.length ? (
            <Fade in={true}>
              <Box>
                <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold", color: theme.palette.primary.main }}>
                  Skin Type Analyzer
                </Typography>
                <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
                  Question {step + 1} of {questions.length}
                </Typography>
                
                <Typography variant="h6" sx={{ mb: 4, fontWeight: '500', textAlign:'left' }}>
                  {questions[step].q}
                </Typography>

                <Grid container spacing={2}>
                  {questions[step].options.map((option, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        onClick={() => handleAnswer(option.points)}
                        sx={{
                          py: 2,
                          borderRadius: "12px",
                          textTransform: "none",
                          fontSize: "1.1rem",
                          color:theme.palette.primary.main,
                          borderColor:theme.palette.primary.main,
                          "&:hover": { backgroundColor: theme.palette.primary.light, color: 'white' }
                        }}
                      >
                        {option.text}
                      </Button>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Fade>
          ) : (
            <Fade in={true}>
              <Box>
                <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold", }}>
                  Your Skin Type is : 
                  <span style={{ color: resultData.color }}> {resultData.title}</span>
                </Typography>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" textAlign="left" sx={{ mb: 2, color: "text.primary" }}>
                  Expert Recommendations :
                </Typography>

                <Card variant="outlined" sx={{ p: 2, backgroundColor: "#f9f9f9", borderRadius: "15px" }}>
                  <List>
                    {resultData.advice.map((item, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircleOutlineIcon sx={{ color: resultData.color }} />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </Card>

                <Button 
                  startIcon={<ReplayIcon />}
                  onClick={resetQuiz} 
                  sx={{ mt: 4 ,color:theme.palette.primary.main}}
                  variant="text"
                >
                  Retake Quiz
                </Button>
              </Box>
            </Fade>
          )}
        </Paper>
      </Container>
    </>
  );
};

export default SkinTypeIdentification;