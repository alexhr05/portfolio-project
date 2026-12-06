import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  Link,
} from "@mui/material";
import Me from "../Images/aboutMe.webp";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import ApiOutlinedIcon from "@mui/icons-material/ApiOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";

import { Link as RouterLink } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { EMAIL, PROFILE_LINKS } from "../data/profile";

// Shown in the hero. A test checks that it matches the number of project pages,
// so update it when you add a project.
const PROJECT_COUNT = 15;

const heroLinks = [
  { label: "GitHub", url: PROFILE_LINKS.github, Icon: GitHubIcon },
  { label: "LinkedIn", url: PROFILE_LINKS.linkedin, Icon: LinkedInIcon },
];

const highlights = [
  { label: `${PROJECT_COUNT} projects`, Icon: FolderOpenOutlinedIcon },
  { label: "SAP Mentorship", Icon: SchoolOutlinedIcon },
  { label: "Accedia internship", Icon: WorkOutlineIcon },
  { label: "Freelance developer", Icon: CodeOutlinedIcon },
];

function Main() {
  useDocumentTitle();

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
      title: "Mentorship Program",
      organization: "SAP",
      description: [
        "Strengthened my Java skills for Android development.",
        "Practiced project management by documenting my work step by step on GitHub.",
        "Worked with a mentor and applied their feedback to improve my work.",    
        "Presented my project to an audience of 60–70 people and answered their questions.",
      ],
    },
    {
      date: "July - September 2023",
      title: "Software Development Intern",
      organization: "Accedia",
      description: [
        "Learned C# and the basics of the .NET framework.",
        "Worked in a small, close-knit team.",    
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
        flexGrow: 1,
        pb: 5,
      }}
    >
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
              alt="Portrait of Alex Hristov"
            />
          </Card>
          {/* Who I am and why it matters, readable in a few seconds:
              name, what I build, proof, highlights, then what to do next. */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
              // Full width on phones (so the text wraps instead of overflowing),
              // at most 520px next to the photo on wider screens.
              width: { xs: "100%", md: "auto" },
              maxWidth: 520,
              minWidth: 0,
              color: "rgb(15, 23, 42)",
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: 32, sm: 40, md: 46, lg: 52 },
                fontWeight: 800,
                lineHeight: 1.1,
                whiteSpace: "nowrap",
              }}
            >
              Alex Hristov
            </Typography>
            <Typography
              sx={{
                mt: 1,
                fontSize: { xs: 18, sm: 20, md: 22 },
                fontWeight: 600,
                lineHeight: 1.35,
                color: "rgb(37, 99, 235)",
              }}
            >
              Software developer building AI, web and mobile apps
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                fontSize: { xs: 14, sm: 15, md: 16 },
                lineHeight: 1.6,
                color: "rgb(51, 65, 85)",
              }}
            >
              Software Engineering student at Sofia University and three-time national
              finalist in NOIT, Bulgaria&apos;s National Olympiad in Information
              Technology.
            </Typography>
            <Box
              component="ul"
              aria-label="Highlights"
              sx={{
                listStyle: "none",
                p: 0,
                m: 0,
                mt: 2,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 1,
              }}
            >
              {highlights.map(({ label, Icon }) => (
                <Box
                  component="li"
                  key={label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 1.25,
                    py: 0.6,
                    borderRadius: "999px",
                    bgcolor: "rgb(255, 255, 255)",
                    boxShadow: "0 1px 2px rgba(15, 23, 42, 0.08)",
                    color: "rgb(30, 41, 59)",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  <Icon sx={{ fontSize: 16, color: "rgb(37, 99, 235)" }} />
                  {label}
                </Box>
              ))}
            </Box>
            <Box
              sx={{
                mt: 2.5,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 1.25,
              }}
            >
              <Button
                component={RouterLink}
                to="/projects"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  px: 2.5,
                  py: 1,
                  borderRadius: "10px",
                  bgcolor: "rgb(37, 99, 235)",
                  fontSize: 15,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": { bgcolor: "rgb(29, 78, 216)" },
                }}
              >
                View Projects
              </Button>
              <Button
                component="a"
                href={`mailto:${EMAIL}`}
                variant="outlined"
                startIcon={<MailOutlineIcon />}
                sx={{
                  px: 2.5,
                  py: 1,
                  borderRadius: "10px",
                  bgcolor: "rgb(255, 255, 255)",
                  borderColor: "rgb(37, 99, 235)",
                  color: "rgb(37, 99, 235)",
                  fontSize: 15,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": { bgcolor: "rgb(239, 246, 255)", borderColor: "rgb(29, 78, 216)" },
                }}
              >
                Contact Me
              </Button>
              {/* Grouped so the two icons wrap to a new line together. */}
              <Box sx={{ display: "flex", gap: 1.25 }}>
                {heroLinks.map(({ label, url, Icon }) => (
                  <IconButton
                    key={label}
                    component="a"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    sx={{
                      width: 44,
                      height: 44,
                      bgcolor: "rgb(255, 255, 255)",
                      color: "rgb(15, 23, 42)",
                      boxShadow: "0 1px 2px rgba(15, 23, 42, 0.08)",
                      "&:hover": { bgcolor: "rgb(239, 246, 255)", color: "rgb(37, 99, 235)" },
                    }}
                  >
                    <Icon />
                  </IconButton>
                ))}
              </Box>
            </Box>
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
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <PersonOutlineIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 22 }} />
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: 18, sm: 20, md: 22, lg: 25, xl: 28 },
                  fontWeight: "bold",
                }}
              >
                Who I Am
              </Typography>
            </Box>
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
                  <Typography component="h3" sx={{ fontSize: 20, fontWeight: 700 }}>Quick Facts</Typography>
                </Box>
                <Typography sx={{ color: "rgb(71, 85, 105)", fontSize: 14, mb: 1 }}>
                  <Box component="span" sx={{ fontWeight: 700, color: "rgb(30, 41, 59)", mr: 1 }}>Location</Box>
                  Bulgaria
                </Typography>
                <Typography sx={{ color: "rgb(71, 85, 105)", fontSize: 14, mb: 1, wordBreak: "break-word" }}>
                  <Box component="span" sx={{ fontWeight: 700, color: "rgb(30, 41, 59)", mr: 1 }}>Email</Box>
                  <Link
                    href={`mailto:${EMAIL}`}
                    underline="hover"
                    sx={{ color: "rgb(37, 99, 235)", fontWeight: 500 }}
                  >
                    {EMAIL}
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
                <Typography component="h3" sx={{ fontSize: 20, fontWeight: 700, mb: 2 }}>Interests</Typography>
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
            <Typography component="h2" sx={{ fontSize: { xs: 20, sm: 22, md: 24 }, fontWeight: 700 }}>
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
                  <Typography component="h3" sx={{ mt: 0.75, fontSize: 18, fontWeight: 700 }}>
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
            <Typography component="h2" sx={{ fontSize: { xs: 20, sm: 22 }, fontWeight: 700 }}>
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
                  <Typography component="h3" sx={{ fontWeight: 700 }}>{category.title}</Typography>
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
    </Box>
  );
}

export default Main;
