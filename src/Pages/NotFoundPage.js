import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink, useRouteError } from "react-router-dom";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Menu from "./Menu.js";

// Shown for unknown URLs (the "*" route) and, as the router's errorElement,
// when a page crashes. useRouteError() is only set in the crash case.
function NotFoundPage() {
  const error = useRouteError();
  // useRouteError() returns null (not undefined) on a normal page.
  const crashed = error != null && error.status !== 404;

  if (crashed) {
    console.error(error);
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Menu />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 2,
          py: { xs: 8, md: 12 },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 72, sm: 96, md: 120 },
            fontWeight: 800,
            lineHeight: 1,
            color: "rgb(37, 99, 235)",
          }}
        >
          {crashed ? "Oops" : "404"}
        </Typography>
        <Typography
          component="h1"
          sx={{ mt: 2, fontSize: { xs: 24, sm: 30 }, fontWeight: 700, color: "rgb(15, 23, 42)" }}
        >
          {crashed ? "Something went wrong" : "Page not found"}
        </Typography>
        <Typography sx={{ mt: 1.5, maxWidth: 460, fontSize: { xs: 15, sm: 17 }, color: "rgb(71, 85, 105)" }}>
          {crashed
            ? "An unexpected error happened while loading this page. Please try again or go back to the homepage."
            : "The page you're looking for doesn't exist or may have been moved."}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.5, mt: 4 }}>
          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            startIcon={<HomeOutlinedIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: "10px",
              bgcolor: "rgb(37, 99, 235)",
              "&:hover": { bgcolor: "rgb(29, 78, 216)" },
            }}
          >
            Go to Home
          </Button>
          <Button
            component={RouterLink}
            to="/projects"
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            sx={{ textTransform: "none", fontWeight: 700, borderRadius: "10px" }}
          >
            View Projects
          </Button>
        </Box>
      </Box>
      <Box
        component="footer"
        sx={{
          width: "100%",
          minHeight: 96,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 2,
          py: 5,
          color: "rgb(148, 163, 184)",
          backgroundColor: "rgb(17, 24, 39)",
        }}
      >
        <Typography sx={{ fontSize: { xs: 12, sm: 14 }, lineHeight: 1.6 }}>
          © {new Date().getFullYear()} Alex Hristov. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default NotFoundPage;
