import React from "react";
import { Box } from "@mui/material";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Menu from "./Menu";
import Footer from "./Footer";

// Shared frame for every page: menu on top, the page in the middle, footer at
// the bottom. ScrollRestoration scrolls to the top when a new page opens and
// restores the previous scroll position when the user goes back.
// `children` is used by the router's error page, which replaces the <Outlet />.
function RootLayout({ children }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <ScrollRestoration />
      <Menu />
      <Box component="main" sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {children ?? <Outlet />}
      </Box>
      <Footer />
    </Box>
  );
}

export default RootLayout;
