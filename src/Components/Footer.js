import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import { EMAIL, PROFILE_LINKS } from "../data/profile";

const footerLinks = [
  { label: "GitHub", url: PROFILE_LINKS.github, Icon: GitHubIcon },
  { label: "LinkedIn", url: PROFILE_LINKS.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", url: PROFILE_LINKS.instagram, Icon: InstagramIcon },
  { label: "Facebook", url: PROFILE_LINKS.facebook, Icon: FacebookIcon },
  { label: "Email", url: `mailto:${EMAIL}`, Icon: MailOutlineIcon },
];

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        minHeight: 96,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.5,
        textAlign: "center",
        px: 2,
        py: 4,
        color: "rgb(148, 163, 184)",
        backgroundColor: "rgb(17, 24, 39)",
      }}
    >
      <Box component="nav" aria-label="Contact and social links" sx={{ display: "flex", gap: 1 }}>
        {footerLinks.map(({ label, url, Icon }) => {
          const isEmail = url.startsWith("mailto:");
          return (
            <IconButton
              key={label}
              component="a"
              href={url}
              // Email opens the mail app; profiles open in a new tab.
              {...(isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={isEmail ? `Email ${EMAIL}` : `${label} (opens in a new tab)`}
              sx={{
                color: "rgb(148, 163, 184)",
                "&:hover": { color: "rgb(255, 255, 255)", bgcolor: "rgba(255, 255, 255, 0.08)" },
              }}
            >
              <Icon />
            </IconButton>
          );
        })}
      </Box>
      <Typography sx={{ fontSize: { xs: 12, sm: 14 }, lineHeight: 1.6 }}>
        © {new Date().getFullYear()} Alex Hristov. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
