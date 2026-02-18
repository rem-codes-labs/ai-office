import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App";
import { getTheme, ThemeMode } from "./theme";
import "./styles.css";

function Root() {
  const [mode, setMode] = React.useState<ThemeMode>(() => {
    const stored = localStorage.getItem("ai-office-theme") as ThemeMode | null;
    return stored ?? "dark";
  });

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("ai-office-theme", mode);
  }, [mode]);

  const theme = React.useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App
        mode={mode}
        onToggle={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
      />
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
