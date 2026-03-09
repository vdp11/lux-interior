import { Box, Typography, Button, Grid } from "@mui/material";


export default function About() {
    return (
        <Box id="about" component="section" sx={{ padding: { xs: 4, md: 8 }, backgroundColor: "#f9f9f9" }}>
            <Grid container spacing={6} alignItems="center">
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box
                        component="img"
                        src="https://images.unsplash.com/photo-1600607687644-c7171b42498c?auto=format&fit=crop&q=80&w=800"
                        alt="Interior Design Studio"
                        crossOrigin="anonymous"
                        sx={{
                            width: "100%",
                            borderRadius: "8px",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                            display: 'block'
                        }}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography variant="overline" color="primary" sx={{ fontWeight: "bold" }}>
                        Our Story
                    </Typography>
                    <Typography variant="h3" sx={{ my: 2, fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                        Elevating Spaces, Inspiring Lives.
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        We believe that every room tells a story. Our team of expert designers
                        works closely with you to turn your vision into a functional, beautiful reality.
                    </Typography>
                    <Button variant="outlined" size="large">Learn More</Button>
                </Grid>
            </Grid>
        </Box>
    );
}