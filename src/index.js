import React from "react";
import ReactDOM from "react-dom/client";
// Self-hosted Roboto (variable font: every weight from 100 to 900 in one file).
import "@fontsource-variable/roboto";
import "./index.css";

import routes from "./route.js";

import { createBrowserRouter } from "react-router";
// React Router v7: the browser version of RouterProvider lives in "react-router/dom".
import { RouterProvider } from "react-router/dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// The site used to have "#" URLs (e.g. /#/projects/blindhelper). Turn old
// links like that into the normal URL (/projects/blindhelper) so they keep
// working. Only on the site root: on any other path the "#" part is ignored
// and the path itself decides the page (an unknown path shows the 404 page).
const { pathname, hash } = window.location;
if ((pathname === "/" || pathname === "/index.html") && hash.startsWith("#/")) {
  window.history.replaceState(null, "", hash.slice(1));
}

const root = ReactDOM.createRoot(document.getElementById("root"));

const router = createBrowserRouter(routes);

// MUI's CssBaseline paints the page background from this theme value,
// so the page color has to be set here (index.css alone gets overridden).
const theme = createTheme({
  typography: {
    fontFamily: '"Roboto Variable", "Roboto", "Helvetica", "Arial", sans-serif',
  },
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
