import React from "react";
import SafeEntranceHomePage from "../Images/SafeEntranceHomePage.webp";
import SafeEntranceDashboard from "../Images/SafeEntranceLessons.webp";
import SafeEntranceLogo from "../Images/logoSafeEntrance.webp";
import PHPLogo from "../Images/PHP.svg";
import HTMLLogo from "../Images/HTML.svg";
import CSSLogo from "../Images/CSS.svg";
import JavaScriptLogo from "../Images/JavaScript.svg";
import MySQLLogo from "../Images/MySQL.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import DeveloperBoardOutlinedIcon from "@mui/icons-material/DeveloperBoardOutlined";

function SafeEntrancePage() {
  return (
    <ProjectDetailsLayout
      title="Safe Entrance"
      dateRange="October 2020 - February 2021"
      duration="5 months"
      heroImage={SafeEntranceLogo}
      heroImageOrientation="portrait"
      achievement="NOIT 2021 – reached the regional round"
      liveDemoUrl="http://juniorwebapp.com/safeentrance.biz/"
      sourceCodeUrl="https://github.com/alexhr05/SafeEntrance"
      overview={[
        "Safe Entrance is a software project for managing controlled access to rooms and buildings such as homes, offices, and businesses. It aims to make entry management easier without needing to remember which key opens each door.",
        "The system connects a server, a microprocessor component, users, and administrators. Users control the hardware by sending requests through the server, while administrators manage users through server requests. The components can communicate over a local network or the Internet.",
      ]}
      technologies={[
        { name: "PHP", category: "Server-side functionality", image: PHPLogo },
        { name: "HTML", category: "Frontend", image: HTMLLogo },
        { name: "CSS", category: "Styling", image: CSSLogo },
        { name: "JavaScript", category: "Interactive behavior", image: JavaScriptLogo },
        { name: "MySQL", category: "Database management", image: MySQLLogo },
        {
          name: "Microprocessor integration",
          category: "Access-control hardware",
          icon: <DeveloperBoardOutlinedIcon sx={{ color: "#2563eb", fontSize: 24 }} />,
        },
       
      ]}
      features={[
        {
          title: "Manage connected doors",
          description:
            "View individual entrances and their current lock status from the access-management interface.",
        },
        {
          title: "Control lock status",
          description:
            "Use the interface to lock or unlock a connected entrance and refresh its status.",
        },
        {
          title: "Manage authorized chips",
          description:
            "View the registered access chips and their assigned access levels.",
        },
        {
          title: "Separate user and administrator access",
          description:
            "Users submit hardware-control requests through the server, while administrators manage user access.",
        },
      ]}
      screenshots={[
        {
          image: SafeEntranceHomePage,
          caption: "Safe Entrance public homepage",
        },
        {
          image: SafeEntranceDashboard,
          caption: "Dashboard for doors and authorized access chips",
        },
      ]}
    />
  );
}

export default SafeEntrancePage;
