import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      // main: "#0D47A1",
      // main:"#714ada"
      main:"#f36e3a",
    },
    secondary: {
      main:"#fadbc5", 
      main2:"#f8966f",
      main3:"#fbb295"
    },
    grey: {
      100: "#F5F7FA",
      300: "#E0E0E0",
      700: "#616161",
    },
    background: {
      default: "#F6F8FB",
      paper: "#FFFFFF",
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
