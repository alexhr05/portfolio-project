import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Main from "./Pages/Main.js";
import reportWebVitals from "./reportWebVitals";

import routes from "./route.js";

import { RouterProvider, createHashRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";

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
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
