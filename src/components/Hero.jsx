import { Box, Typography, Button, Container } from "@mui/material";
import heroImage from "../assets/hero-bg.png";

export default function Hero() {

    const scrollToPortfolio = () => {
        const element = document.getElementById("portfolio");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <Box
            sx={{
                height: "100vh",
                backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${heroImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center", // Centered for a more dramatic, premium feel
                position: 'relative'
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        background: "rgba(255,255,255,0.15)", // Subtle translucent background
                        backdropFilter: "blur(20px) saturate(180%)", // Glassmorphism
                        border: "1px solid rgba(255, 255, 255, 0.2)", // Sophisticated border
                        padding: { xs: 6, md: 8 },
                        maxWidth: "700px",
                        borderRadius: 4,
                        boxShadow: "0px 20px 60px rgba(0,0,0,0.3)",
                        textAlign: "center",
                        margin: "0 auto", // Center the box itself
                        color: "white" // Changed to white to contrast with the dark/luxury image
                    }}
                >
                    <Typography
                        variant="overline"
                        sx={{
                            letterSpacing: 6,
                            color: "#d4af37", // Brighter gold for better visibility on dark bg
                            fontWeight: "bold",
                            mb: 2,
                            display: 'block'
                        }}
                    >
                        LUXINTERIOR
                    </Typography>

                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 700,
                            marginTop: 1,
                            fontSize: { xs: "2.8rem", md: "3.8rem" },
                            fontFamily: "'Playfair Display', serif",
                            textShadow: "0 4px 8px rgba(0,0,0,0.2)", // Subtle text shadow for depth
                            lineHeight: 1.1,
                            mb: 3
                        }}
                    >
                        Crafting Timeless Luxury. Elevating Your Sanctuary.
                    </Typography>

                    <Typography
                        sx={{
                            marginTop: 2,
                            color: "rgba(255,255,255,0.9)",
                            lineHeight: 1.8,
                            fontSize: '1.2rem',
                            maxWidth: "90%",
                            margin: "0 auto",
                            fontWeight: 300
                        }}
                    >
                        Award-winning interior design that transforms houses
                        into personal sanctuaries of style and comfort.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={scrollToPortfolio}
                        size="large"
                        sx={{
                            marginTop: 5,
                            backgroundColor: "#8b6f47",
                            paddingX: 6,
                            paddingY: 1.8,
                            fontSize: '1.1rem',
                            borderRadius: 50,
                            boxShadow: "0 10px 20px rgba(139, 111, 71, 0.4)",
                            '&:hover': {
                                backgroundColor: "#6d5635",
                                transform: "scale(1.05)",
                                transition: "all 0.3s"
                            }
                        }}
                    >
                        Explore Our Designs
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}