import { createTheme } from "@mui/material/styles";

const light = {
  ink: "#0F1724",
  paper: "#FBFAF9",
  surface: "#FFFFFF",
  border: "rgba(15,23,36,0.08)",
  accent: "#2563EB",
};

const dark = {
  ink: "#E6E8EB",
  paper: "#0B0F1A",
  surface: "#131827",
  border: "rgba(230,232,235,0.12)",
  accent: "#5B8CFF",
};

export type ThemeMode = "light" | "dark";

export const getTheme = (mode: ThemeMode) => {
  const palette = mode === "dark" ? dark : light;
  return createTheme({
    palette: {
      mode,
      primary: { main: palette.accent },
      secondary: { main: palette.ink },
      text: { primary: palette.ink },
      background: { default: palette.paper, paper: palette.surface },
    },
    typography: {
      fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      h1: { fontSize: "2.8rem", fontWeight: 600, lineHeight: 1.1 },
      h2: { fontSize: "2rem", fontWeight: 600, lineHeight: 1.2 },
      h3: { fontSize: "1.4rem", fontWeight: 600 },
      body1: { fontSize: "1rem", lineHeight: 1.7 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 12,
            paddingInline: 20,
            paddingBlock: 10,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
          },
        },
      },
    },
  });
};

export const tokens = { light, dark };
