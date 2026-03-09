import { Card, CardContent, Typography, Box, Grid } from "@mui/material";

import { Link } from "react-router-dom";
import ChairIcon from "@mui/icons-material/Chair";
import KitchenIcon from "@mui/icons-material/Kitchen";
import BedIcon from "@mui/icons-material/Bed";
import WorkIcon from "@mui/icons-material/Work";

export default function Services() {
    const services = [
        { title: "Living Room Design", slug: "living-room", icon: <ChairIcon sx={{ fontSize: 50 }} /> },
        { title: "Kitchen Design", slug: "kitchen", icon: <KitchenIcon sx={{ fontSize: 50 }} /> },
        { title: "Bedroom Design", slug: "bedroom", icon: <BedIcon sx={{ fontSize: 50 }} /> },
        { title: "Office Interior", slug: "office", icon: <WorkIcon sx={{ fontSize: 50 }} /> }
    ];

    return (
        <Box id="services" component="section" sx={{ padding: 6 }}>
            <Typography variant="h3" textAlign="center" gutterBottom sx={{ mb: 6, fontFamily: "'Playfair Display', serif" }}>
                Our Services
            </Typography>

            <Grid container spacing={4} justifyContent="center">
                {services.map((service, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                        <Card
                            component={Link}
                            to={`/services/${service.slug}`}
                            sx={{
                                textDecoration: "none",
                                textAlign: "center",
                                padding: 3,
                                height: '100%',
                                transition: '0.3s',
                                '&:hover': { boxShadow: 10, transform: 'translateY(-5px)' }
                            }}
                        >
                            <CardContent>
                                <Box sx={{ color: "#8b6f47" }}>{service.icon}</Box>
                                <Typography variant="h6" sx={{ mt: 2, color: 'text.primary' }}>
                                    {service.title}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}