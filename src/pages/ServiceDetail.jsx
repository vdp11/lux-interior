import { useParams, Link } from "react-router-dom";
import { Container, Typography, Button, List, ListItem, ListItemIcon, ListItemText, Grid } from "@mui/material";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// Complete mock data for services
const serviceData = {
    "living-room": {
        title: "Living Room Design",
        subtitle: "The Heart of Your Home",
        description: "Our living room designs balance sophisticated luxury with daily functionality. We focus on creating a space that feels both grand for entertaining and intimate for relaxation.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
        features: [
            "Custom Furniture & Layout Planning",
            "Lighting Design & Ambiance Control",
            "Curated Art & Accessory Selection",
            "Premium Material & Fabric Sourcing"
        ]
    },
    "kitchen": {
        title: "Kitchen Design",
        subtitle: "Cooking Meets Style",
        description: "Modern kitchens designed for efficiency and elegance, blending functionality with timeless style.",
        image: "https://images.unsplash.com/photo-1580584123456-0b64f0f64fa3?auto=format&fit=crop&q=80&w=1200",
        features: [
            "Custom Cabinetry & Storage Solutions",
            "High-End Appliances Integration",
            "Lighting & Ventilation Optimization",
            "Countertops & Surface Material Selection"
        ]
    },
    "bedroom": {
        title: "Bedroom Design",
        subtitle: "Your Personal Sanctuary",
        description: "Bedrooms that promote relaxation, rejuvenation, and a sense of calm, tailored to your lifestyle.",
        image: "https://images.unsplash.com/photo-1598300054255-29a70a204b3b?auto=format&fit=crop&q=80&w=1200",
        features: [
            "Bed & Bedding Customization",
            "Mood Lighting Design",
            "Wardrobe & Storage Planning",
            "Decor & Textile Selection"
        ]
    },
    "office": {
        title: "Office Interior",
        subtitle: "Productivity Meets Elegance",
        description: "Stylish and functional office interiors designed to boost productivity and impress clients.",
        image: "https://images.unsplash.com/photo-1598327100179-0f9275fc14a6?auto=format&fit=crop&q=80&w=1200",
        features: [
            "Ergonomic Furniture Solutions",
            "Smart Lighting & Acoustics",
            "Workspace Optimization",
            "Tech Integration & Cable Management"
        ]
    }
};

export default function ServiceDetail() {
    const { serviceSlug } = useParams();
    const service = serviceData[serviceSlug];

    if (!service) {
        return (
            <Container sx={{ py: 10, textAlign: 'center' }}>
                <Typography variant="h4">Service Not Found</Typography>
                <Button component={Link} to="/" sx={{ mt: 2 }}>Back to Home</Button>
            </Container>
        );
    }

    return (
        <Container sx={{ py: 10 }}>
            <Typography variant="overline" color="primary">LuxInterior Services</Typography>
            <Typography variant="h2" sx={{ mb: 2, fontFamily: "'Playfair Display', serif" }}>
                {service.title}
            </Typography>
            <Typography variant="h5" sx={{ mb: 4, color: 'text.secondary' }}>
                {service.subtitle}
            </Typography>

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <img
                        src={service.image}
                        alt={service.title}
                        style={{ width: '100%', borderRadius: '8px' }}
                    />
                </Grid>

                <Grid xs={12} md={6}>
                    <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem' }}>
                        {service.description}
                    </Typography>
                    <List>
                        {service.features.map((feature, idx) => (
                            <ListItem key={idx}>
                                <ListItemIcon>
                                    <CheckCircleOutlineIcon color="primary" />
                                </ListItemIcon>
                                <ListItemText primary={feature} />
                            </ListItem>
                        ))}
                    </List>
                    <Button
                        variant="outlined"
                        component={Link}
                        to="/services"
                        sx={{ mt: 3 }}
                    >
                        Back to All Services
                    </Button>
                </Grid>
            </Grid>
        </Container>
    );
}