import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavClick = (id) => {
        // If we are NOT on the home page, go home first, then scroll
        if (location.pathname !== "/") {
            navigate("/");
            // Small delay to allow the Home page to load before scrolling
            setTimeout(() => {
                scrollToSection(id);
            }, 100);
        } else {
            scrollToSection(id);
        }
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 70;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <AppBar position="sticky" sx={{ background: "#1c1c1c", boxShadow: 3 }}>
            <Toolbar>
                <Typography
                    variant="h5"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        color: "#d4af37",
                        fontWeight: "bold",
                        textDecoration: 'none',
                        fontFamily: "'Playfair Display', serif"
                    }}
                >
                    LuxInterior
                </Typography>

                <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
                    {/* Page Link: Navigates to the /services page */}
                    <Button
                        component={Link}
                        to="/services"
                        color="inherit"
                    >
                        Services
                    </Button>

                    {/* Anchor Links: Scrolls to section (or goes home then scrolls) */}
                    <Button color="inherit" onClick={() => handleNavClick("about")}>
                        About
                    </Button>

                    <Button color="inherit" onClick={() => handleNavClick("contact")}>
                        Contact
                    </Button>

                    <Button
                        variant="outlined"
                        sx={{
                            color: "#d4af37",
                            borderColor: "#d4af37",
                            ml: 2,
                            '&:hover': { borderColor: "#fff", color: "#fff" }
                        }}
                    >
                        Book Consultation
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}