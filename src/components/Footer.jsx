import { Box, Typography, Container, Divider, Stack } from "@mui/material";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';

export default function Footer() {
    return (
        <Box sx={{ backgroundColor: "#1a1a1a", py: 4, color: "#aaa" }}>
            <Container maxWidth="xl">
                <Box sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexDirection: { xs: "column", md: "row" },
                    gap: { xs: 3, md: 0 }
                }}>
                    {/* Left: Contact Info */}
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 500 }}>
                        Contact info@ateller.org | 805-554-4871 | www.atteleracoc.com
                    </Typography>

                    {/* Center: Brand Name */}
                    <Typography
                        variant="h5"
                        sx={{
                            color: "#c5a059",
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 400
                        }}
                    >
                        LuxInterior
                    </Typography>

                    {/* Right: Social Icons */}
                    <Stack direction="row" spacing={2}>
                        <FacebookIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#c5a059" } }} />
                        <TwitterIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#c5a059" } }} />
                        <InstagramIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#c5a059" } }} />
                        <PinterestIcon sx={{ fontSize: 18, cursor: "pointer", "&:hover": { color: "#c5a059" } }} />
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
}