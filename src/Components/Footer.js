import React from "react";
import { Box, Typography } from "@mui/material";

function Footer() {
  return (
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
  );
}

export default Footer;
