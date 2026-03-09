import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#8b6f47", // gold
        },
        secondary: {
            main: "#1c1c1c", // charcoal
        },
        background: {
            default: "#f5f5f5"
        }
    },

    typography: {
        fontFamily: "'Playfair Display', serif",
        h2: {
            fontWeight: 700
        },
        h4: {
            fontWeight: 600
        }
    }
});

export default theme;