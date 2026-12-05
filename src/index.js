import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import routes from "./route.js";

import { RouterProvider, createHashRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const root = ReactDOM.createRoot(document.getElementById("root"));

const router = createHashRouter(routes);

// MUI's CssBaseline paints the page background from this theme value,
// so the page color has to be set here (index.css alone gets overridden).
const theme = createTheme({
  palette: {
    background: {
      default: "rgb(245, 246, 248)",
    },
  },
});

root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
);
