import { Box, Typography, Container, Grid, Card, CardContent, Button, Divider, Paper } from "@mui/material";
import { Link } from "react-router-dom";
import ChairIcon from "@mui/icons-material/Chair";
import KitchenIcon from "@mui/icons-material/Kitchen";
import BedIcon from "@mui/icons-material/Bed";
import WorkIcon from "@mui/icons-material/Work";
import GroupsIcon from "@mui/icons-material/Groups";
import EngineeringIcon from "@mui/icons-material/Engineering";
import PaletteIcon from "@mui/icons-material/Palette";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import servicesHero from "../assets/services-hero.png";

const services = [
    {
        name: "Living Room Design",
        slug: "living-room",
        icon: <ChairIcon sx={{ fontSize: 40 }} />,
        description: "Transform your main living space into a hub of comfort and sophisticated design."
    },
    {
        name: "Kitchen Design",
        slug: "kitchen",
        icon: <KitchenIcon sx={{ fontSize: 40 }} />,
        description: "Blending functionality with culinary elegance for the heart of your home."
    },
    {
        name: "Bedroom Design",
        slug: "bedroom",
        icon: <BedIcon sx={{ fontSize: 40 }} />,
        description: "Creating serene, personalized retreats for rejuvenation and restful sleep."
    },
    {
        name: "Office Interior",
        slug: "office",
        icon: <WorkIcon sx={{ fontSize: 40 }} />,
        description: "Professional workspaces that inspire productivity and reflect your brand's identity."
    }
];

const processSteps = [
    {
        title: "Discovery",
        description: "We start with a thorough consultation to understand your vision, needs, and lifestyle.",
        icon: <GroupsIcon sx={{ fontSize: 32 }} />
    },
    {
        title: "Concept & Design",
        description: "Our designers craft mood boards, layout plans, and 3D visualizations for your approval.",
        icon: <PaletteIcon sx={{ fontSize: 32 }} />
    },
    {
        title: "Implementation",
        description: "We manage the entire build, sourcing materials and coordinating with expert craftsmen.",
        icon: <EngineeringIcon sx={{ fontSize: 32 }} />
    },
    {
        title: "Refinement",
        description: "The final touches are applied with precision, ensuring every detail meets our luxury standards.",
        icon: <ArchitectureIcon sx={{ fontSize: 32 }} />
    }
];

export default function ServicesPage() {
    return (
        <Box sx={{ bgcolor: "background.default", pb: 10 }}>
            {/* Hero Section */}
            <Box
                sx={{
                    height: "50vh",
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${servicesHero})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    textAlign: "center",
                    mb: 8
                }}
            >
                <Container maxWidth="md">
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 700,
                            mb: 2,
                            letterSpacing: 2
                        }}
                    >
                        Our Expert Services
                    </Typography>
                    <Typography variant="h5" sx={{ opacity: 0.9, fontWeight: 300 }}>
                        Elevating every corner of your life with bespoke interior solutions.
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="lg">
                {/* Introduction */}
                <Box sx={{ textAlign: 'center', mb: 10 }}>
                    <Typography
                        variant="overline"
                        sx={{ color: "primary.main", fontWeight: 'bold', letterSpacing: 2 }}
                    >
                        What We Do
                    </Typography>
                    <Typography
                        variant="h3"
                        sx={{
                            fontFamily: "'Playfair Display', serif",
                            mt: 1,
                            mb: 3
                        }}
                    >
                        Specialized Design for Every Space
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: "text.secondary",
                            maxWidth: "700px",
                            margin: "0 auto",
                            lineHeight: 1.8
                        }}
                    >
                        Whether you're looking to refresh a single room or master plan a full commercial renovation,
                        our team brings decades of experience and a keen eye for detail to every project.
                    </Typography>
                </Box>

                {/* Services Grid */}
                <Grid container spacing={4} sx={{ mb: 12 }}>
                    {services.map((service, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                            <Card
                                component={Link}
                                to={`/services/${service.slug}`}
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    textDecoration: "none",
                                    transition: "all 0.4s ease-in-out",
                                    border: '1px solid transparent',
                                    "&:hover": {
                                        transform: "translateY(-10px)",
                                        boxShadow: 15,
                                        borderColor: 'primary.main'
                                    }
                                }}
                            >
                                <CardContent sx={{ textAlign: "center", p: 4 }}>
                                    <Box sx={{ color: "primary.main", mb: 2 }}>{service.icon}</Box>
                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                        sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                                    >
                                        {service.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {service.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                <Divider sx={{ mb: 12 }} />

                {/* Process Section */}
                <Box sx={{ mb: 12 }}>
                    <Typography
                        variant="h3"
                        textAlign="center"
                        sx={{
                            fontFamily: "'Playfair Display', serif",
                            mb: 8
                        }}
                    >
                        Our Design Journey
                    </Typography>
                    <Grid container spacing={4}>
                        {processSteps.map((step, index) => (
                            <Grid size={{ xs: 12, md: 3 }} key={index}>
                                <Box sx={{ textAlign: "center", position: 'relative' }}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            borderRadius: '50%',
                                            bgcolor: 'secondary.main',
                                            color: 'white',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto',
                                            mb: 3,
                                            boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
                                        }}
                                    >
                                        {step.icon}
                                    </Paper>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                        {index + 1}. {step.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {step.description}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Why Choose Us */}
                <Box
                    sx={{
                        bgcolor: "secondary.main",
                        color: "white",
                        p: { xs: 4, md: 8 },
                        borderRadius: 4,
                        textAlign: "center"
                    }}
                >
                    <Typography
                        variant="h3"
                        sx={{ fontFamily: "'Playfair Display', serif", mb: 4 }}
                    >
                        Ready to Transform Your Home?
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.8, mb: 4, fontWeight: 300 }}>
                        Let's work together to create a space that reflects your unique style.
                    </Typography>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        sx={{ px: 6, py: 1.5, fontSize: '1.1rem', borderRadius: 50 }}
                    >
                        Schedule a Consultation
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}