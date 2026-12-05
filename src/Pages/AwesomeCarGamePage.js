import React from "react";
import AwesomeCarGameImage from "../Images/AwesomeCarGame.webp";
import AwesomeCarGamePlay from "../Images/AwesomeCarGamePlay.webp";
import JavaLogo from "../Images/Java.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import CarCrashOutlinedIcon from "@mui/icons-material/CarCrashOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";

function AwesomeCarGamePage() {
  return (
    <ProjectDetailsLayout
      title="Awesome Car Game"
      heroImage={AwesomeCarGameImage}
      heroImageOrientation="portrait"
      sourceCodeUrl="https://gitlab.com/Alexhr/awesome-car-game"
      overview={[
        "Awesome Car Game is a single-player racing game created as a school project. The player drives along a road and tries to survive as long as possible while avoiding other cars and obstacles.",
        "The game displays the player's score and remaining health during play. Collisions put the player's health at risk, so the goal is to keep driving and achieve a higher score.",
      ]}
      technologies={[
        { name: "Java", category: "Programming language", image: JavaLogo },
        {
          name: "2D graphics",
          category: "Game visuals",
          icon: <GridViewOutlinedIcon sx={{ color: "#7c3aed", fontSize: 24 }} />,
        },
        {
          name: "Collision handling",
          category: "Game mechanics",
          icon: <CarCrashOutlinedIcon sx={{ color: "#dc2626", fontSize: 24 }} />,
        },
        {
          name: "Score and health tracking",
          category: "Gameplay system",
          icon: <MonitorHeartOutlinedIcon sx={{ color: "#0284c7", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Single-player driving",
          description: "Control one car and try to survive for as long as possible.",
        },
        {
          title: "Avoid traffic and obstacles",
          description: "Dodge other cars and objects on the road to avoid collisions.",
        },
        {
          title: "Track score and health",
          description: "View your current score and remaining health while playing.",
        },
      ]}
      screenshots={[
        {
          image: AwesomeCarGamePlay,
          caption: "Gameplay showing the score, health, and traffic",
          orientation: "portrait",
        },
      ]}
      dateRange="December 2022 - January 2023"
      duration="Less than one month"
    />
  );
}

export default AwesomeCarGamePage;
