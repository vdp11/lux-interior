import { Typography, Box, Grid, Container, Paper, IconButton } from "@mui/material";
import { useState } from "react";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import VisibilityIcon from '@mui/icons-material/Visibility';

const projects = [
    {
        title: "The Golden Hour Penthouse",
        category: "Residential Architecture",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
        description: "A masterclass in modern luxury overlooking the cityscape."
    },
    {
        title: "Artisanal Culinary Suite",
        category: "Kitchen Design",
        image: "https://images.unsplash.com/photo-1556912177-f51b03867946?auto=format&fit=crop&q=80&w=1200",
        description: "Blending Italian marble with professional-grade appliances."
    },
    {
        title: "Serenity Master Retreat",
        category: "Interior Styling",
        image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=1200",
        description: "Ethereal tones and organic textures for ultimate rest."
    },
    {
        title: "Metropolitan Executive Office",
        category: "Commercial Interior",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
        description: "Sleek, productive environments for the modern leader."
    },
    {
        title: "Velvet Lounge Residence",
        category: "Home Decor",
        image: "https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?auto=format&fit=crop&q=80&w=1200",
        description: "Rich textures and deep tones for a cozy yet grand atmosphere."
    },
    {
        title: "Minimalist Glass Pavilion",
        category: "Architecture",
        image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=1200",
        description: "Where indoor living meets the natural world in perfect harmony."
    }
];

export default function Portfolio() {
    const [photoIndex, setPhotoIndex] = useState(0);
    const [open, setOpen] = useState(false);

    return (
        <Box id="portfolio" component="section" sx={{ py: 12, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                {/* Header Section */}
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography
                        variant="overline"
                        sx={{ color: "primary.main", fontWeight: 'bold', letterSpacing: 3 }}
                    >
                        Our Masterpieces
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "'Playfair Display', serif",
                            mt: 1,
                            mb: 2,
                            fontSize: { xs: '2.5rem', md: '3.5rem' }
                        }}
                    >
                        The Portfolio
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: "text.secondary",
                            maxWidth: "600px",
                            margin: "0 auto",
                            lineHeight: 1.8
                        }}
                    >
                        Explore our curated selection of award-winning interior and architectural projects.
                    </Typography>
                </Box>

                {/* Projects Grid */}
                <Grid container spacing={4}>
                    {projects.map((project, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                            <Paper
                                elevation={0}
                                sx={{
                                    borderRadius: 3,
                                    overflow: 'hidden',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                    aspectRatio: '1/1',
                                    '&:hover': {
                                        transform: 'translateY(-10px)',
                                        '& .overlay': { opacity: 1 },
                                        '& img': { transform: 'scale(1.1)' }
                                    }
                                }}
                                onClick={() => {
                                    setPhotoIndex(index);
                                    setOpen(true);
                                }}
                            >
                                {/* Background Image */}
                                <Box
                                    component="img"
                                    src={project.image}
                                    alt={project.title}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: '0.6s ease-in-out'
                                    }}
                                />

                                {/* Modern Hover Overlay */}
                                <Box
                                    className="overlay"
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'flex-end',
                                        padding: 4,
                                        opacity: 0,
                                        transition: 'opacity 0.4s ease',
                                        color: 'white'
                                    }}
                                >
                                    <IconButton
                                        sx={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            bgcolor: 'rgba(255,255,255,0.2)',
                                            color: 'white',
                                            backdropFilter: 'blur(5px)',
                                            '&:hover': { bgcolor: 'primary.main' }
                                        }}
                                    >
                                        <VisibilityIcon />
                                    </IconButton>

                                    <Typography variant="overline" sx={{ letterSpacing: 2, opacity: 0.8 }}>
                                        {project.category}
                                    </Typography>
                                    <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
                                        {project.title}
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Lightbox Integration */}
            {open && (
                <Lightbox
                    mainSrc={projects[photoIndex].image}
                    nextSrc={projects[(photoIndex + 1) % projects.length].image}
                    prevSrc={
                        projects[(photoIndex + projects.length - 1) % projects.length].image
                    }
                    onCloseRequest={() => setOpen(false)}
                    onMovePrevRequest={() =>
                        setPhotoIndex((photoIndex + projects.length - 1) % projects.length)
                    }
                    onMoveNextRequest={() =>
                        setPhotoIndex((photoIndex + 1) % projects.length)
                    }
                    imageTitle={projects[photoIndex].title}
                    imageCaption={projects[photoIndex].description}
                />
            )}
        </Box>
    );
}