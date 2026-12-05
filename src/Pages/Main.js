import React from "react";
import logo from "../logo.svg";
import {
  Box,
  Typography,
  alpha,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  IconButton,
  Link,
} from "@mui/material";
import IntroductionImage from "../Images/programmingLanguages.jpg";
import TreasureHunterImage from "../Images/treasureHunters.png";
import SafeEntrance from "../Images/SafeEntranceHomePage.png";
import FamousBulgarianPeople from "../Images/FamousBulgarianPeople.png";
import InteractiveElectronics from "../Images/InteractiveElectronics.png";
import BlindHelper from "../Images/blindHelperScreenShot.jpg";
import Me from "../Images/aboutMe.png";

import "../index.css";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import ApiOutlinedIcon from "@mui/icons-material/ApiOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";

import Menu from "./Menu.js";
import { Link as RouterLink } from "react-router-dom";

function Main() {
  const icons = [
    {
      label: "Instagram",
      iconBut: <InstagramIcon sx={{ fontSize: { xs: 20, sm: 24, md: 27, lg: 30, xl: 34 } }} />,
      url: "https://www.instagram.com/a.hristov_05/",
    },
    {
      label: "Facebook",
      iconBut: <FacebookIcon sx={{ fontSize: { xs: 20, sm: 24, md: 27, lg: 30, xl: 34 } }} />,
      url: "https://www.facebook.com/profile.php?id=100023840763475",
    },
    {
      label: "LinkedIn",
      iconBut: <LinkedInIcon sx={{ fontSize: { xs: 20, sm: 24, md: 27, lg: 30, xl: 34 } }} />,
      url: "https://www.linkedin.com/in/alex-hristov-14b00a277/",
    },
  ];
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <DesktopWindowsOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 18 }} />,
      skills: [
        { name: "React & Next.js", level: 78 },
        { name: "JavaScript and TypeScript", level: 86 },
        { name: "HTML & CSS", level: 91 },

      ],
    },
    {
      title: "Backend Development",
      icon: <ApiOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 18 }} />,
      skills: [
        { name: "Java", level: 67 },
        { name: "Python", level: 76 },
        { name: "C++", level: 90 },
        { name: "PHP", level: 50 },
      ],
    },
    {
      title: "Tools & DevOps",
      icon: <SettingsOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 18 }} />,
      skills: [
        { name: "Docker & Kubernetes", level: 52 },
        { name: "Git & GitHub", level: 89 },
      ],
    },
    {
      title: "Database",
      icon: <StorageOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 18 }} />,
      skills: [
        { name: "MySQL", level: 80 },
        { name: "Microsoft SQL Server 2025", level: 60 },
      ],
    },
    {
      title: "AI",
      icon: <AutoAwesomeOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 18 }} />,
      skills: [
        { name: "AI-assisted development", level: 82 },
        { name: "Prompt engineering", level: 75 },
        { name: "LLM integration", level: 68 },
      ],
    },
  ];
  const journeyEntries = [
    {
      date: "February - June 2026",
      title: "Freelance Software Developer",
      organization: "Edit Creation",
      description: [
        "Customized an investor portal on a ready-made platform using HTML, CSS and JavaScript. Designed layouts, tables, media embeds and other interface features.",
        "Worked directly with the client to turn requests into functional software solutions.",
      ],
    },
     {
      date: "November 2025 - March 2026",
      title: "Mentorship program",
      organization: "SAP",
      description: [
        "Learn more and exercise my skills in Java for android development.",
        "Practiced the skill of project management skills by documenting my work step by step in GitHub.Gained experience in working with a mentor and receiving feedback on my work",    
        "Gained experience in presenting project to an audience of 50-60 people and answering questions about the project.",
      ],
    },
    {
      date: "July - September 2023",
      title: "Software Development Intern",
      organization: "Accedia",
      description: [
        "Learn C# and a little .NET framework.",
        "Worked in a small team, but close-knit team",    
        "Gained practical experience by contributing to software development tasks during an internship.",
      ],
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "rgb(255, 255, 255)",
        minHeight: "100vh",
      }}
    >
      <Menu />

      <Box
        sx={{
          mx: { xs: 2, sm: 4, md: "15%", lg: "18%", xl: "20%" },
          mt: { xs: 3, sm: 4, md: 7 },
          borderRadius: "30px",
          boxShadow: 2,
          mb: 3,
        }}
      >
        <Box
          sx={{
            bgcolor: "rgb(230, 230, 230)",
            borderTopLeftRadius: "30px",
            borderTopRightRadius: "30px",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: { xs: "center", md: "space-evenly" },
            alignItems: "center",
            gap: { xs: 2, sm: 3, md: 6 },
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 3, sm: 4, md: 3 },
          }}
        >
          <Card
            sx={{
              border: "1px solid",
              borderRadius: { xs: "20px", md: "28px" },
              overflow: "hidden",
              flexShrink: 0,
              width: { xs: 160, sm: 180, md: 220, lg: 250, xl: 270 },
              height: { xs: 200, sm: 225, md: 280, lg: 315, xl: 330 },
            }}
          >
            <CardMedia
              component="img"
              sx={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
              src={Me}
              alt="Me"
            />
          </Card>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: { xs: "100%", md: "auto" },
              color: "black",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: 28, sm: 36, md: 44, lg: 52, xl: 56 },
                fontWeight: 700,
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              Alex Hristov
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: 16, sm: 18, md: 20, lg: 23, xl: 26 },
                mt: { xs: 0.5, sm: 1, md: 2 },
                textAlign: "center",
              }}
            >
              Software Developer
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: { xs: 1.5, sm: 2, md: 3 },
                mt: { xs: 1.5, sm: 2, md: 3 },
              }}
            >
              {icons.map((icon) => (
                <IconButton
                  key={icon.url}
                  component="a"
                  href={icon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${icon.label} (opens in a new tab)`}
                  sx={{
                    bgcolor: "rgb(255, 255, 255)",
                    color: "rgb(25, 118, 210)",
                    borderRadius: 100,
                    width: { xs: 40, sm: 44, md: 48, lg: 52 },
                    height: { xs: 40, sm: 44, md: 48, lg: 52 },
                  }}
                >
                  {icon.iconBut}
                </IconButton>
              ))}
            </Box>
            <Button
              component={RouterLink}
              to="/projects"
              endIcon={<ArrowForwardIcon />}
              variant="contained"
              sx={{
                mt: { xs: 2, sm: 2.5 },
                mb: { xs: -0.5, sm: -2 },
                px: 2.5,
                py: 1.1,
                borderRadius: "10px",
                bgcolor: "rgb(37, 99, 235)",
                color: "white",
                fontSize: { xs: 13, sm: 14 },
                fontWeight: 700,
                "&:hover": { bgcolor: "rgb(29, 78, 216)" },
              }}
            >
              Explore My Work
            </Button>
          </Box>
        </Box>
        <Box
          sx={{
            bgcolor: "rgb(255, 255, 255)",
            boxShadow: 1,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box
            sx={{
              mt: { xs: 1, md: 3 },
              display: "flex",
              flexDirection: "column",
              p: 3,
              pl: { xs: 3, md: 5 },
              width: "100%",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: 18, sm: 20, md: 22, lg: 25, xl: 28 },
                fontWeight: "bold",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <PersonOutlineIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 22 }} />
                <span>Who I Am</span>
              </Box>
            </Typography>
            <Typography
              sx={{
                mt: 3,
                fontSize: { xs: 15, sm: 16, md: 16, lg: 18, xl: 20 },
              }}
            >
              Hello! I'm Alex Hristov, a software developer and computer science
              student at Sofia University. I enjoy turning ideas into practical
              applications and building software that is clear, useful and reliable.
            </Typography>
            <Typography
              sx={{
                mt: 3,
                fontSize: { xs: 15, sm: 16, md: 16, lg: 18, xl: 20 },
                lineHeight: 1.75,
                
              }}
            >
              I graduated from NPMG in Sofia with a specialization in Software and
              Hardware Sciences. My experience includes web development, mobile
              applications, desktop applications and game development.
            </Typography>
            <Typography
              sx={{
                mt: 3,
                fontSize: { xs: 15, sm: 16, md: 16, lg: 18, xl: 20 },
                lineHeight: 1.75,
              }}
            >
              I am responsible, adaptable and comfortable working in a team. I pay
              attention to detail, communicate openly and aim to deliver projects
              on time while continuing to learn and improve.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: { xs: "100%", md: "46%" },
              p: 3,
            }}
          >
            <Card sx={{ borderRadius: "18px", boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                  <BoltOutlinedIcon sx={{ color: "rgb(37, 99, 235)" }} />
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>Quick Facts</Typography>
                </Box>
                <Typography sx={{ color: "rgb(71, 85, 105)", fontSize: 14, mb: 1 }}>
                  <Box component="span" sx={{ fontWeight: 700, color: "rgb(30, 41, 59)", mr: 1 }}>Location</Box>
                  Bulgaria
                </Typography>
                <Typography sx={{ color: "rgb(71, 85, 105)", fontSize: 14, mb: 1, wordBreak: "break-word" }}>
                  <Box component="span" sx={{ fontWeight: 700, color: "rgb(30, 41, 59)", mr: 1 }}>Email</Box>
                  <Link
                    href="mailto:alexhr05@gmail.com"
                    underline="hover"
                    sx={{ color: "rgb(37, 99, 235)", fontWeight: 500 }}
                  >
                    alexhr05@gmail.com
                  </Link>
                </Typography>
                <Typography sx={{ color: "rgb(71, 85, 105)", fontSize: 14 }}>
                  <Box component="span" sx={{ fontWeight: 700, color: "rgb(30, 41, 59)", mr: 1 }}>Languages</Box>
                  Bulgarian, English
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ borderRadius: "18px", boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography sx={{ fontSize: 20, fontWeight: 700, mb: 2 }}>Interests</Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {["UI/UX Design", "Cloud Computing", "Web Accessibility", "Photography", "Hiking"].map((interest) => (
                    <Box
                      key={interest}
                      sx={{
                        px: 1.25,
                        py: 0.75,
                        borderRadius: "999px",
                        bgcolor: "rgb(239, 246, 255)",
                        color: "rgb(37, 99, 235)",
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {interest}
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
        <Box
          sx={{
            bgcolor: "rgb(255, 255, 255)",
            p: { xs: 3, sm: 4, md: 5 },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: "10px",
                bgcolor: "rgb(239, 246, 255)",
              }}
            >
              <WorkOutlineIcon sx={{ color: "rgb(37, 99, 235)" }} />
            </Box>
            <Typography sx={{ fontSize: { xs: 20, sm: 22, md: 24 }, fontWeight: 700 }}>
              My Journey
            </Typography>
          </Box>
          <Box sx={{ mt: 3, ml: 1.5, position: "relative" }}>
            <Box
              sx={{
                position: "absolute",
                left: "6px",
                top: 8,
                bottom: 20,
                width: "1px",
                bgcolor: "rgb(226, 232, 240)",
              }}
            />
            {journeyEntries.map((entry) => (
              <Box key={entry.title} sx={{ display: "flex", gap: 2, position: "relative", mb: 3 }}>
                <Box
                  sx={{
                    width: 13,
                    height: 13,
                    flexShrink: 0,
 
                    borderRadius: "50%",
                    // Blue dot only for ongoing roles, i.e. dates like "February 2026 - Present".
                    bgcolor: /present/i.test(entry.date)
                      ? "rgb(37, 99, 235)"
                      : "rgb(203, 213, 225)",
                    border: "2px solid white",
                    zIndex: 1,
                  }}
                />
                <Box sx={{ pb: 1 }}>
                  <Typography sx={{ color: "rgb(37, 99, 235)", fontSize: 14, fontWeight: 700 }}>
                    {entry.date}
                  </Typography>
                  <Typography sx={{ mt: 0.75, fontSize: 18, fontWeight: 700 }}>
                    {entry.title}
                  </Typography>
                  {entry.organization && (
                    <Typography sx={{ mt: 0.5, color: "rgb(100, 116, 139)", fontSize: 14 }}>
                      {entry.organization}
                    </Typography>
                  )}
                  {Array.isArray(entry.description) ? (
                    <Box
                      component="ul"
                      sx={{
                        mt: 1,
                        mb: 0,
                        pl: 3,
                        color: "rgb(71, 85, 105)",
                        lineHeight: 1.7,
                        fontSize: 14,
                      }}
                    >
                      {entry.description.map((item) => (
                        <Box component="li" key={item} sx={{ mb: 0.5 }}>
                          {item}
                        </Box>
                      ))}
                    </Box>
                  ) : (
                    <Typography sx={{ mt: 1, color: "rgb(71, 85, 105)", lineHeight: 1.7, fontSize: 14 }}>
                      {entry.description}
                    </Typography>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
        <Box
          sx={{
            bgcolor: "rgb(255, 255, 255)",
            p: { xs: 2.5, md: 3.5 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "10px",
                bgcolor: "rgb(239, 246, 255)",
              }}
            >
              <InsightsOutlinedIcon sx={{ color: "rgb(37, 99, 235)" }} />
            </Box>
            <Typography sx={{ fontSize: { xs: 20, sm: 22 }, fontWeight: 700 }}>
              Skills &amp; Expertise
            </Typography>
          </Box>
          <Box
            sx={{
              mt: 3,
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "repeat(2, minmax(0, 1fr))",
              },
              columnGap: 4,
              rowGap: 3,
            }}
          >
            {skillCategories.map((category) => (
              <Box key={category.title}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  {category.icon}
                  <Typography sx={{ fontWeight: 700 }}>{category.title}</Typography>
                </Box>
                {category.skills.map((skill) => (
                  <Box key={skill.name} sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 0.75,
                        fontSize: 12,
                      }}
                    >
                      <Typography sx={{ fontSize: "inherit" }}>{skill.name}</Typography>
                      
                    </Box>
                    <Box
                      sx={{
                        height: 6,
                        borderRadius: 999,
                        bgcolor: "rgb(241, 243, 246)",
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          width: `${skill.level}%`,
                          height: "100%",
                          borderRadius: "inherit",
                          bgcolor: "rgb(37, 99, 235)",
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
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
          mt: 5,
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

export default Main;
