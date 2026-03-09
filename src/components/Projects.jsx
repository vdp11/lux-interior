import { Grid, CardMedia, Typography, Box, Container } from "@mui/material";

export default function Projects() {
    const projects = [
        {
            title: "1. Aspen Mountain Lodge",
            img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "2. Sophisticated Monaco Penthouse",
            img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "3. Exclusive Dubai Residence",
            img: "https://images.unsplash.com/photo-1600566753190-17f0bcd2a6c4?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "4. Historic Paris Apartment",
            img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "5. Sprawling Hamptons Estate",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "6. Contemporary Singapore Skyscraper",
            img: "https://images.unsplash.com/photo-1600607687644-c7171b42498c?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <Box sx={{ py: 8, backgroundColor: "#fff" }}>
            <Container maxWidth="xl">
                <Typography
                    variant="h5"
                    sx={{
                        mb: 4,
                        fontWeight: 600,
                        color: "#333",
                        letterSpacing: 1,
                        textTransform: "uppercase",
                        fontSize: "1.1rem"
                    }}
                >
                    OUR PORTFOLIO
                </Typography>

                <Grid container spacing={2}>
                    {projects.map((project, index) => (
                        <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
                            <Box sx={{ mb: 2 }}>
                                <CardMedia
                                    component="img"
                                    image={project.img}
                                    sx={{
                                        aspectRatio: "1.5 / 1",
                                        borderRadius: 0,
                                        border: "1px solid #ddd",
                                        p: 0.5,
                                        backgroundColor: "#fff"
                                    }}
                                />
                                <Typography
                                    sx={{
                                        mt: 1.5,
                                        fontSize: "0.85rem",
                                        color: "#333",
                                        fontWeight: 500
                                    }}
                                >
                                    {project.title}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}