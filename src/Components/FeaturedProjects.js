import React from "react";
import { Box, Typography, Link as MuiLink } from "@mui/material";
import { Link as RouterLink } from "react-router";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { projects, featuredProjects } from "../data/projects";

const BLUE = "rgb(37, 99, 235)";

// Gold only for real awards, so it keeps its meaning.
const BADGES = {
  award: {
    Icon: EmojiEventsOutlinedIcon,
    bgcolor: "rgb(254, 243, 199)",
    color: "rgb(146, 64, 14)",
  },
  new: { Icon: AutoAwesomeOutlinedIcon, bgcolor: "rgb(239, 246, 255)", color: "rgb(29, 78, 216)" },
  mentorship: {
    Icon: SchoolOutlinedIcon,
    bgcolor: "rgb(239, 246, 255)",
    color: "rgb(29, 78, 216)",
  },
};

const cards = [];
for (const featured of featuredProjects) {
  const project = projects.find((p) => p.url === featured.url);
  // Skip a url with no matching project, so a typo can't break the home page.
  if (!project) continue;

  cards.push({
    url: project.url,
    title: project.title,
    tags: project.tags,
    imagePath: featured.imagePath ?? project.imagePath, // own image if given
    highlight: featured.highlight,
    badge: featured.badge,
    summary: featured.summary,
  });
}

function FeaturedProjects() {
  return (
    <Box
      component="section"
      aria-labelledby="featured-projects-heading"
      sx={{ bgcolor: "rgb(255, 255, 255)", p: { xs: 3, sm: 4, md: 5 }, pb: { xs: 2, md: 3 } }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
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
            <StarOutlineRoundedIcon sx={{ color: BLUE }} />
          </Box>
          <Typography
            id="featured-projects-heading"
            component="h2"
            sx={{ fontSize: { xs: 20, sm: 22, md: 24 }, fontWeight: 700 }}
          >
            Featured Projects
          </Typography>
        </Box>
        <MuiLink
          component={RouterLink}
          to="/projects"
          underline="hover"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            color: BLUE,
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          See all {projects.length} projects
          <ArrowForwardIcon sx={{ fontSize: 18 }} />
        </MuiLink>
      </Box>

      <Box
        sx={{
          mt: 3,
          display: "grid",
          gap: { xs: 2.5, lg: 2 },
          // One column, three across only once each card has room (~215px).
          gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" },
        }}
      >
        {cards.map((project) => {
          const badge = BADGES[project.badge] ?? BADGES.new;
          return (
            <Box
              component="article"
              key={project.url}
              sx={{
                position: "relative",
                display: "flex",
                // Stacked on phones, image beside the text on tablets,
                // stacked again in the three-column layout.
                flexDirection: { xs: "column", sm: "row", lg: "column" },
                overflow: "hidden",
                borderRadius: "16px",
                border: "1px solid rgb(226, 232, 240)",
                bgcolor: "rgb(255, 255, 255)",
                transition: "transform 160ms ease, box-shadow 160ms ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 24px rgba(15, 23, 42, 0.12)",
                },
                "&:focus-within": { outline: `2px solid ${BLUE}`, outlineOffset: 2 },
                "@media (prefers-reduced-motion: reduce)": {
                  transition: "none",
                  "&:hover": { transform: "none" },
                },
              }}
            >
              <Box
                component="img"
                src={project.imagePath}
                alt=""
                loading="lazy"
                sx={{
                  display: "block",
                  flexShrink: 0,
                  width: { xs: "100%", sm: 240, lg: "100%" },
                  height: { xs: 170, sm: "auto", lg: 140 },
                  minHeight: { sm: 170, lg: 0 },
                  objectFit: "cover",
                  objectPosition: "top",
                  bgcolor: "rgb(241, 245, 249)",
                }}
              />
              <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1, p: 2 }}>
                <Box
                  sx={{
                    alignSelf: "flex-start",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    px: 1,
                    py: 0.25,
                    borderRadius: "999px",
                    bgcolor: badge.bgcolor,
                    color: badge.color,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  <badge.Icon sx={{ fontSize: 14 }} />
                  {project.highlight}
                </Box>
                <Typography
                  component="h3"
                  sx={{
                    mt: 1,
                    fontSize: 18,
                    fontWeight: 700,
                    lineHeight: 1.3,
                    color: "rgb(15, 23, 42)",
                  }}
                >
                  {/* The title is the link; ::after stretches it over the whole card. */}
                  <MuiLink
                    component={RouterLink}
                    to={`/projects/${project.url}`}
                    underline="none"
                    sx={{
                      color: "inherit",
                      "&:focus-visible": { outline: "none" },
                      "&::after": { content: '""', position: "absolute", inset: 0 },
                    }}
                  >
                    {project.title}
                  </MuiLink>
                </Typography>
                <Typography
                  sx={{ mt: 0.75, fontSize: 14, lineHeight: 1.55, color: "rgb(71, 85, 105)" }}
                >
                  {project.summary}
                </Typography>
                <Box
                  component="ul"
                  aria-label="Technologies"
                  sx={{
                    listStyle: "none",
                    p: 0,
                    m: 0,
                    mt: 1.5,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.75,
                  }}
                >
                  {project.tags.slice(0, 3).map((tag) => (
                    <Box
                      component="li"
                      key={tag}
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: "6px",
                        bgcolor: "rgb(238, 243, 255)",
                        color: "rgb(36, 87, 197)",
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </Box>
                  ))}
                </Box>
                <Box
                  aria-hidden="true"
                  sx={{
                    mt: "auto",
                    pt: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    color: BLUE,
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  View project <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

export default FeaturedProjects;
