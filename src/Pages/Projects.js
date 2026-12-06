import React from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Pagination,
  Chip,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { Link, useSearchParams } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { projects as items } from "../data/projects";

function Projects() {
  useDocumentTitle("Projects");

  const pageSize = 6;
  const totalPages = Math.ceil(items.length / pageSize);

  // The current page lives in the URL (?page=2), so it survives reloads,
  // shared links and coming back from a project's details page.
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedPage = Number(searchParams.get("page"));
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= totalPages
      ? requestedPage
      : 1;
  const changePage = (newPage) =>
    setSearchParams(newPage === 1 ? {} : { page: String(newPage) });

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentItems = items.slice(startIndex, endIndex);
  const projectPath = (url) => `/projects/${url}`;
  // Passed to the details page so "Back to Projects" returns to this page.
  const listUrl = currentPage === 1 ? "/projects" : `/projects?page=${currentPage}`;

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        pb: 5,
      }}
    >
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#f5f6f8",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography component="h1" sx={{ fontSize: 36, mt: 6, fontWeight: "bold" }}>
          Portfolio
        </Typography>
        <Typography sx={{ fontSize: 20, mt: 3, mb: 8, px: 2 }}>
            Welcome to my online portfolio. Here you'll see all of my projects
            over the years.
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", mx: { xs: 2, sm: 4, md: 8 }, my: 5 }}>
        <Grid container spacing={3} alignItems="stretch">
          {currentItems.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={item.url} sx={{ display: "flex" }}>
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  minHeight: 390,
                  borderRadius: 3,
                  boxShadow: "0 1px 4px rgba(20, 35, 55, 0.12)",
                  transition: "transform 160ms ease, box-shadow 160ms ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 8px 20px rgba(20, 35, 55, 0.14)",
                  },
                }}
              >
                <Link
                  to={projectPath(item.url)}
                  state={{ from: listUrl }}
                  aria-label={`View ${item.title} details`}
                  style={{ display: "block", lineHeight: 0 }}
                >
                  <CardMedia
                    component="img"
                    image={item.imagePath}
                    alt={item.title}
                    // First row is visible immediately; load the rest when scrolled near.
                    loading={index < 3 ? "eager" : "lazy"}
                    sx={{ height: 200, objectFit: "cover" }}
                  />
                </Link>
                <CardContent
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    flexGrow: 1,
                    p: 2.5,
                    "&:last-child": { pb: 2 },
                  }}
                >
                  <Typography
                    component="h2"
                    sx={{ fontSize: 20, fontWeight: 700, color: "#172033" }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#566174",
                      fontSize: 16,
                      lineHeight: 1.5,
                      mt: 0.75,
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp: 4,
                      overflow: "hidden",
                    }}
                  >
                    {item.text}
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: "auto", pt: 2 }}>
                    {item.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          height: 24,
                          borderRadius: 1.5,
                          backgroundColor: "#eef3ff",
                          color: "#2457c5",
                          fontSize: 14,
                        }}
                      />
                    ))}
                  </Box>
                  <Button
                    component={Link}
                    to={projectPath(item.url)}
                    state={{ from: listUrl }}
                    startIcon={<ArrowForwardIcon />}
                    sx={{
                      mt: 1.5,
                      p: 0,
                      color: "#1457e8",
                      textTransform: "none",
                      fontSize: 14,
                      fontWeight: 500,
                      "&:hover": { backgroundColor: "transparent", color: "#0c3fb3" },
                    }}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            variant="outlined"
            count={totalPages}
            page={currentPage}
            onChange={(_, newPage) => changePage(newPage)}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default Projects;
