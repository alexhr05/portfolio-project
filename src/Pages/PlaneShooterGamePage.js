import PlaneShooterGamePlay from "../Images/PlaneShooterGamePlay.webp";
import PlaneShooterGameStartScreen from "../Images/PlaneShooterGameStartScreen.webp";
import PlaneShooterGameCover from "../Images/planeShooterGameMiddlePart.webp";
import PythonLogo from "../Images/Python.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import SportsEsportsOutlinedIcon from "@mui/icons-material/SportsEsportsOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";

function PlaneShooterGamePage() {
  return (
    <ProjectDetailsLayout
      title="Plane Shooter Game"
      heroImage={PlaneShooterGameCover}
      heroImageOrientation="portrait"
      achievement="Grade 10 project - evolved from Multiplayer Car Game"
      dateRange="June 2022"
      duration="About one to two weeks"
      sourceCodeUrl="https://github.com/alexhr05/Plane-Shooter-Game"
      overview={[
        "Plane Shooter Game is a Python game made with Pygame as a follow-up to my Multiplayer Car Game project. I rebuilt the game logic using classes and more advanced programming techniques.",
        "The gameplay is centered around aiming at targets. The project was developed over about one to two weeks, with a focus on improving reflexes, observation, and concentration.",
      ]}
      technologies={[
        { name: "Python", category: "Programming language", image: PythonLogo },
        {
          name: "Pygame",
          category: "2D game library",
          icon: <SportsEsportsOutlinedIcon sx={{ color: "#7c3aed", fontSize: 24 }} />,
        },
        {
          name: "Object-oriented programming",
          category: "Class-based game logic",
          icon: <AccountTreeOutlinedIcon sx={{ color: "#2563eb", fontSize: 24 }} />,
        },
        {
          name: "Game state and HUD",
          category: "Gameplay systems",
          icon: <DashboardOutlinedIcon sx={{ color: "#0284c7", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Plane shooter gameplay",
          description:
            "Aim and shoot at targets in an arcade-style game built around a moving road and aircraft.",
        },
        {
          title: "Live gameplay indicators",
          description:
            "The game screen displays the current level, lives, kills, cash, fuel, and elapsed time.",
        },
        {
          title: "Mouse-start screen",
          description:
            "A dedicated opening screen prompts the player to click the mouse to begin.",
        },
        {
          title: "Class-based game logic",
          description:
            "The game builds on the previous project with logic organized around classes.",
        },
      ]}
      screenshots={[
         {
          image: PlaneShooterGameStartScreen,
          caption: "Start screen",
          orientation: "portrait",
        },
        {
          image: PlaneShooterGamePlay,
          caption: "Gameplay with level, lives, kills, and fuel indicators",
          orientation: "portrait",
        },
       
      ]}
    />
  );
}

export default PlaneShooterGamePage;
