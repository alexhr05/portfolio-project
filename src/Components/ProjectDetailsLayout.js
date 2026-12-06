import React from "react";
import { Box, Button, CardMedia, Typography, Paper,
  Stack
 } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const panelSx = {
  p: { xs: 2, sm: 2.5 },
  border: "1px solid rgb(226, 232, 240)",
  borderRadius: "14px",
  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
};



function ProjectDetailsLayout({
  title,
  heroImage,
  heroImageOrientation = "landscape",
  overview,
  technologies = [],
  features = [],
  screenshots = [],
  dateRange,
  duration,
  // achievement: awards and competition results only (shown with a trophy).
  // context: other useful facts, e.g. "School project" (neutral info icon).
  achievement,
  context,
  liveDemoUrl,
  sourceCodeUrl,
  backTo = "/projects",
}) {
  const overviewParagraphs = Array.isArray(overview) ? overview : [overview];
  // When opened from the projects list, go back to the same list page (e.g. ?page=2).
  const location = useLocation();
  const backLink = location.state?.from ?? backTo;
  useDocumentTitle(title);


  return ( 
  <Box sx={{ flexGrow: 1, bgcolor: "rgb(248, 250, 252)", pb: 5 }}>
    <Box
            sx={{
          width: "100%",
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 3 },
        }}
        >
          <Button
            component={RouterLink}
            to={backLink}
            startIcon={<ArrowBackIcon />}
            sx={{
              mb: 1.5,
              px: 0,
              color: "rgb(71, 85, 105)",
              textTransform: "none",
              fontSize: 18,
              "&:hover": { bgcolor: "transparent", color: "rgb(37, 99, 235)" },
            }}
          >
            Back to Projects
          </Button>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              bgcolor: "rgb(226, 232, 240)",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            {/* "landscape": a full-width banner (cropped to fit).
                "portrait": the whole image, centered and at most 300px wide;
                also used for logos and small images, whatever their shape.
                Portrait images are never stretched beyond their real size
                (width "auto" + maxWidth), so small images stay sharp. */}
            <CardMedia
              component="img"
              image={heroImage}
              alt={`${title} preview`}
              sx={{
                width: heroImageOrientation === "portrait" ? "auto" : "100%",
                maxWidth:
                  heroImageOrientation === "portrait"
                    ? { xs: "min(100%, 240px)", sm: "min(100%, 300px)" }
                    : "none",
                height:
                  heroImageOrientation === "portrait"
                    ? "auto"
                    : { xs: 210, sm: 280, md: 360 },
                maxHeight:
                  heroImageOrientation === "portrait"
                    ? { xs: 420, sm: 500, md: 560 }
                    : "none",
                objectFit: heroImageOrientation === "portrait" ? "contain" : "cover",
                borderRadius: "12px",
              }}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              mt: 2.5,
            }}
          >
            <Typography
              component="h1"
              sx={{
                flex: "1 1 280px",
                color: "rgb(15, 23, 42)",
                fontSize: { xs: 28, sm: 34, md: 40 },
                fontWeight: 800,
                lineHeight: 1.15,
              }}
            >
              {title}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {liveDemoUrl && (
              <Button
                component="a"
                href={liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                variant="contained"
                startIcon={<OpenInNewIcon />}
                sx={{ textTransform: "none", fontWeight: 700, mt:1 }}
              >
                Live Demo
              </Button>
            )}
            {sourceCodeUrl && (
              <Button
                
                href={sourceCodeUrl}
                target="_blank"
                rel="noreferrer"
                variant="contained"
                startIcon={<GitHubIcon />}
                sx={{
                  bgcolor: "rgb(15, 23, 42)",
                  textTransform: "none",
                  fontWeight: 700,
                  mt:1,
                  "&:hover": { bgcolor: "rgb(30, 41, 59)" },
                }}
              >
                Source Code
              </Button>
            )}
          </Box>
        </Box>
        {(dateRange || duration || achievement || context) && (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: { xs: 1.5, sm: 2 },
              mt: 1,
              color: "rgb(71, 85, 105)",
              fontSize: 15,
            }}
          >
            {dateRange && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <CalendarMonthOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 16 }} />
                {dateRange}
              </Box>
            )}
            {duration && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <ScheduleOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 16 }} />
                {duration}
              </Box>
            )}
            {achievement && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <EmojiEventsOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 16 }} />
                {achievement}
              </Box>
            )}
            {context && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <InfoOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 16 }} />
                {context}
              </Box>
            )}
          </Box>
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 2fr) minmax(240px, 1fr)",
            },
            alignItems: "start",
            gap: 2,
            mt: 3,
          }}
        >
          <Stack spacing={2} sx={{ minWidth: 0 }}>
 {features.length > 0 && (
              <Paper component="section" elevation={0} sx={panelSx}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                  <CheckCircleOutlineIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 19 }} />
                  <Typography component="h2" sx={{ fontSize: 25, fontWeight: 800 }}>
                    Key Features
                  </Typography>
                </Box>
                <Stack spacing={1}>
                  {features.map((feature) => (
                    <Box
                      key={feature.title}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1,
                        p: 1.25,
                        borderRadius: "10px",
                        bgcolor: "rgb(248, 250, 252)",
                      }}
                    >
                      <CheckCircleOutlineIcon
                        sx={{ color: "rgb(34, 197, 94)", fontSize: 17, mt: 0.15 }}
                      />
                      <Box>
                        <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
                          {feature.title}
                        </Typography>
                        {feature.description && (
                          <Typography
                            sx={{
                              mt: 0.4,
                              color: "rgb(71, 85, 105)",
                              fontSize: 16,
                              lineHeight: 1.6,
                            }}
                          >
                            {feature.description}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            )}

            {overviewParagraphs.filter(Boolean).length > 0 && (
              <Paper component="section" elevation={0} sx={panelSx}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                  <ArticleOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 19 }} />
                  <Typography component="h2" sx={{ fontSize: 25, fontWeight: 800 }}>
                    Project Overview
                  </Typography>
                </Box>
                <Stack spacing={1.5}>
                  {overviewParagraphs.filter(Boolean).map((paragraph, index) => (
                    <Typography
                      key={`${index}-${paragraph.slice(0, 24)}`}
                      sx={{
                        
                        fontSize: 18,
                        lineHeight: 1.7,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {paragraph}
                    </Typography>
                  ))}
                </Stack>
              </Paper>
            )}

           
          </Stack>

          {technologies.length > 0 && (
            <Paper component="section" elevation={0} sx={panelSx}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <CodeOutlinedIcon sx={{ color: "rgb(37, 99, 235)", fontSize: 19 }} />
                <Typography component="h2" sx={{ fontSize: 25, fontWeight: 800 }}>
                  Technologies Used
                </Typography>
              </Box>
              <Stack spacing={0.75}>
                {technologies.map((technology) => (
                  <Box
                    key={technology.name}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      p: 1,
                      border: "1px solid rgb(226, 232, 240)",
                      borderRadius: "9px",
                    }}
                  >
                    {technology.image ? (
                      <Box
                        component="img"
                        src={technology.image}
                        alt=""
                        aria-hidden="true"
                        sx={{ width: 24, height: 24, objectFit: "contain" }}
                      />
                    ) : (
                      technology.icon || (
                        <CodeOutlinedIcon
                          sx={{ color: "rgb(37, 99, 235)", fontSize: 22 }}
                        />
                      )
                    )}
                    <Box>
                      <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                        {technology.name}
                      </Typography>
                      {technology.category && (
                        <Typography sx={{ color: "rgb(100, 116, 139)", fontSize: 14 }}>
                          {technology.category}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Paper>
          )}
        </Box>
        {screenshots.length > 0 && (
          <Paper component="section" sx={{ ...panelSx, mt: 2 }}>
            <Typography component="h2" sx={{ mb: 1.5, fontSize: 25, fontWeight: 800 }}>
              Screenshots
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr)",
                gap: { xs: 2, sm: 2.5 },
              }}
            >
              {screenshots.map((screenshot) => (
                <Box
                  key={screenshot.caption}
                  sx={{
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems:
                      screenshot.orientation === "portrait" ? "center" : "stretch",
                  }}
                >
                  <Typography
                    sx={{
                      mt: 0.75,
                      mb: 1,
                      color: "rgb(71, 85, 105)",
                      fontSize: { xs: 16, sm: 18, md: 20 },
                      fontWeight: 600,
                    }}
                  >
                    {screenshot.caption}
                  </Typography>
                  <CardMedia
                    component="img"
                    image={screenshot.image}
                    alt={screenshot.caption}
                    loading="lazy"
                    sx={{
                      display: "block",
                      // "auto" width + maxWidth: shown at the image's real size,
                      // shrunk to fit if it is too big, but never stretched
                      // (stretching small screenshots makes them blurry).
                      alignSelf: "center",
                      width: "auto",
                      maxWidth:
                        screenshot.orientation === "portrait"
                          ? { xs: "min(100%, 240px)", sm: "min(100%, 300px)" }
                          : "100%",
                      height: "auto",
                      objectFit: "contain",
                      borderRadius: "8px",
                      bgcolor: "rgb(241, 245, 249)",
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Paper>
        )}

    </Box>
  </Box>);
}

export default ProjectDetailsLayout;
