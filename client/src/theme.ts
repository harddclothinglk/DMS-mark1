import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#000000" },
    secondary: { main: "#000000" },
    text: {
      primary: "#000000",
      secondary: "#444444",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    divider: "#000000",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: "none" },
        contained: { backgroundColor: "#000", color: "#fff" },
        outlined: { borderColor: "#000", color: "#000" },
      },
    },
    MuiAppBar: {
      styleOverrides: { colorPrimary: { backgroundColor: "#000" } },
    },
  },
});

export default theme;
