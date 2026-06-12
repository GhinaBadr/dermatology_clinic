import { Box, Button, Card, CardActions, CardContent, CardHeader, Typography, Divider } from "@mui/material"; // أضفنا Divider هنا
import React, { useState } from "react";
import theme from "../../theme/theme";
import Modal from '@mui/material/Modal';

const VisitHistoryCard = ({ visitHistory }) => {
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '5px solid #f36e3a',
        boxShadow: 24,
        p: 4,
        borderRadius: '20px'
    };

    const [selectedVisit, setSelectedVisit] = useState(null);

    const handleOpen = (visit) => setSelectedVisit(visit);
    const handleClose = () => setSelectedVisit(null);

    return (
        <Box sx={{ display: 'flex', justifyContent: 'left', gap: 5, flexWrap: 'wrap', my: 2 }}>
            {visitHistory.map((visit) => (
                <Card 
                    key={visit.id}
                    sx={{
                        maxWidth: 450,
                        borderRadius: '20px',
                        borderWidth: '2px',
                        borderColor: 'ButtonHighlight',
                        mb: 4, my: 2, p: 2,
                        transition: '0.3s', 
                        "&:hover": {scale:1.1, borderColor: theme.palette.primary.main }
                    }}
                >
                    <CardHeader title={visit.doctorName} sx={{ color: theme.palette.primary.main, textAlign: 'left' }} />
                    <CardContent>
                        <Typography sx={{ textAlign: 'left' }}>Date : {visit.date}</Typography>
                        <Typography sx={{ textAlign: 'left' }}>Time : {visit.time}</Typography>
                        <Typography sx={{ fontWeight: '600', textAlign: 'left' }}>Status : {visit.status}</Typography>
                    </CardContent>
                    <CardActions>
                        <Button 
                            fullWidth 
                            onClick={() => handleOpen(visit)} 
                            sx={{
                                textAlign: 'center',
                                color: 'black',
                                fontWeight: '700',
                                borderRadius: '30px',
                                backgroundColor: theme.palette.primary.light,
                                "&:hover": { backgroundColor: theme.palette.primary.main, color: 'white' }
                            }}
                        >
                            View Report
                        </Button>
                    </CardActions>
                </Card>
            ))}

            <Modal
                open={Boolean(selectedVisit)}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    {selectedVisit && (
                        <>
                            <Typography id="modal-modal-title" variant="h5" component="h2" sx={{ color: theme.palette.primary.main, fontWeight: 'bold' }}>
                                Visit Report
                            </Typography>
                            
                            <Divider sx={{ my: 2 }} />
                            
                            <Typography variant="subtitle1"><strong>Doctor:</strong> {selectedVisit.doctorName}</Typography>
                            <Typography variant="subtitle1"><strong>Date:</strong> {selectedVisit.date}</Typography>
                            
                            <Box sx={{ mt: 3, p: 2, bgcolor: '#f9f9f9', borderRadius: '10px' }}>
                                <Typography id="modal-modal-description" sx={{ fontStyle: 'italic' }}>
                                    {selectedVisit.report || "No detailed report available for this visit."}
                                </Typography>
                            </Box>

                            <Button 
                                onClick={handleClose} 
                                sx={{ mt: 3, float: 'right', fontWeight: 'bold', color: theme.palette.primary.main }}
                            >
                                Close
                            </Button>
                        </>
                    )}
                </Box>
            </Modal>
        </Box>
    );
};

export default VisitHistoryCard;