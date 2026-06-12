import { Box, Card, CardContent, CardHeader, CardMedia, Typography } from "@mui/material";
import React from "react";
import theme from "../../theme/theme";

const NewsCard = ({filteredNews}) => {
    return(
        <Box sx={{display:'flex',justifyContent:'space-evenly',flexWrap:'wrap',my:7}}>
            {filteredNews.map((news) => (
                <Card sx={{maxWidth:350,
                borderRadius:'20px',
                borderWidth:'2px',
                borderColor:'ButtonHighlight',
                mb:4,my:2,
                transition: '0.3s',
                "&:hover":{scale:1.1}}}>
                    <CardHeader title={news.title}
                    sx={{textAlign:'left',color:theme.palette.primary.main}}/>
                    <CardContent>
                        <Typography sx={{textAlign:'left'}}>
                            {news.content}
                        </Typography>
                        <Typography sx={{textAlign:'right',fontSize:'14px',color:'GrayText',mt:1}}>
                            {news.date}
                        </Typography>
                    </CardContent>
                    <CardMedia image={news.image}
                    sx={{height:250,width:350}}/>
                </Card>
            ))}
        </Box>
    );
};

export default NewsCard;