import { createTheme } from "@mui/material/styles";
import { background, logo, white } from "./colors";

/**
 * MUI theme (dark only). Its palette is built from the logo colours in
 * `colors.ts`; MUI also handles breakpoints, typography and baseline resets.
 */
export const theme = createTheme({
  cssVariables: { cssVarPrefix: "mui" },
  breakpoints: {
    values: { xs: 0, sm: 768, md: 1024, lg: 1280, xl: 1600 },
  },
  palette: {
    mode: "dark",
    background: { default: background, paper: background },
    primary: { main: logo.coral, contrastText: white },
    text: { primary: white, secondary: "rgba(255,255,255,0.6)" },
  },
  typography: {
    fontFamily: "var(--font-sans), system-ui, sans-serif",
    button: { textTransform: "none", letterSpacing: 0 },
  },
  shape: { borderRadius: 0 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: "var(--bg)", color: "var(--fg)" },
      },
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
});
