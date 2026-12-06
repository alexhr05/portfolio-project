import React from "react";
import CinemaManagementSystemAdminPanel from "../Images/CinemaManagementSystemAdminPanel.webp";
import CinemaManagementSystemDefaultUserCommands from "../Images/CinemaManagementSystemDefaultUserCommands.webp";
import CinemaManagementSystemLogo from "../Images/CinemaManagementSystemWelcomeTitle.webp";
import CPlusPlusLogo from "../Images/CPlusPlus.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";

function CinemaManagementSystemPage() {
  return (
    <ProjectDetailsLayout
      title="Cinema Management System"
      heroImage={CinemaManagementSystemLogo}
      dateRange="May 2025 - June 2025"
      duration="About 1 month"
      heroImageOrientation="portrait"
      sourceCodeUrl="https://github.com/alexhr05/cinema-management-system"
      overview={[
        "The Cinema Management System is a C++ command-line application for managing a cinema's movies, sessions, halls, and ticket activity. It provides separate command menus for administrators and regular users, so each role has access to the tasks it needs.",
        "Administrators can add, update, and remove movies, create sessions, manage halls, and review user histories and tickets. Users can browse movies, buy tickets, and view their watched-movie history. Movie records include details such as type, title, rating, duration, production year, and genre.",
      ]}
      technologies={[
        { name: "C++", category: "Programming language", image: CPlusPlusLogo },
        {
          name: "Command-line interface",
          category: "User interface",
          icon: <TerminalOutlinedIcon sx={{ color: "#16a34a", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Separate administrator and user commands",
          description:
            "Role-based command menus provide different options for administrators and regular users.",
        },
        {
          title: "Movie catalog management",
          description:
            "Administrators can add, update, and remove movies, including details such as title, rating, duration, year, and genre.",
        },
        {
          title: "Session and hall management",
          description:
            "Create cinema sessions, open or close halls, and view the available halls and movies.",
        },
        {
          title: "Tickets and viewing history",
          description:
            "Users can buy tickets and view their history, while administrators can look up user histories and tickets.",
        },
      ]}
      screenshots={[
        {
          image: CinemaManagementSystemAdminPanel,
          caption: "Administrator commands and movie management",
        },
        {
          image: CinemaManagementSystemDefaultUserCommands,
          caption: "Regular user commands and viewing history",
        },
      ]}
    />
  );
}

export default CinemaManagementSystemPage;
