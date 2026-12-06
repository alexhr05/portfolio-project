// Every project shown on the site, newest first. The Projects page lists
// them all; the home page shows the ones in featuredProjects below.
// `url` is the project's page: /projects/<url>.
import TreasureHunterImage from "../Images/treasureHunters.webp";
import SafeEntrance from "../Images/SafeEntranceMain.webp";
import InteractiveElectronics from "../Images/InteractiveElectronics.webp";
import BlindHelper from "../Images/blindHelperScreenShot.webp";
import AIModelMaker from "../Images/AIModelMaker_2.webp";
import PersonalInformationAppPic from "../Images/PersonalInformationAppPic.webp";
import PlaneShooterGame from "../Images/planeShooterGameMiddlePart.webp";
import MultiplayerCarGame from "../Images/multiplayerCarGame.webp";
import AwesomeCarGame from "../Images/AwesomeCarGame.webp";
import BankSAAS from "../Images/BankSAASLoginPage.webp";
import RestaurantManagementSystem from "../Images/RestaruantManagementSystemWelcomeTitle.webp";
import CinemaManagementSystem from "../Images/CinemaManagementSystemDefaultUserCommands.webp";
import SmartDevicesManagementSystem from "../Images/SmartHomeManagementSystemForProjectPage.webp";
import neuralWeatherHotTemp from "../Images/NeuralWeatherHotTemp.webp";
import UniversityCoursesManagementSystem from "../Images/UniversityCoursesManagementSystemAdminLogin.webp";
import SmartDevicesDashboard from "../Images/SmartHomeManagementSystemMainPage.webp";

export const projects = [
  {
    imagePath: neuralWeatherHotTemp,
    title: "Neural Weather",
    text: "Neural Weather is an interactive temperature-prediction application for Bulgaria. It combines a browser-based map with neural network models trained on historical ERA5 weather data.",
    url: "neuralweather",
    tags: ["Python", "Keras", "FastAPI", "ERA5", "Leaflet"],
  },
  {
    imagePath: SmartDevicesManagementSystem,
    title: "Smart Devices Management System",
    text: "This smart devices management system allows users to remotely control and monitor connected smart devices. It provides an overview of all devices, their locations, current states, recent activity, and network information.",
    url: "smartdevicesmanagementsystem",
    tags: ["Java", "PHP", "MySQL", "Microprocessor integration"],
  },
  {
    imagePath: RestaurantManagementSystem,
    title: "Restaurant Management System",
    text: "This restaurant management system is designed to be effective and easy to use. Depending on their role, users can manage inventory, the menu, orders, and revenue.",
    url: "restaurantmanagementsystem",
    tags: ["C++"],
  },
  {
    imagePath: BlindHelper,
    title: "Blind Helper",
    text: "I developed this project with a friend for NOIT. We reached the national round, placing 3rd overall and 1st in our category. It is a mobile app for people with visual impairments that tells them what is in front of them.",
    url: "blindhelper",
    tags: ["Accessibility", "Mobile app", "Java"],
  },
  {
    imagePath: AIModelMaker,
    title: "AI Model Maker",
    text: "A desktop app I built with a school friend for NOIT 2024. Users upload a dataset, train a neural network on it and use the model for predictions, all through a simple interface.",
    url: "aimodelmaker",
    tags: ["AI", "Electron", "React", "Python"],
  },
  {
    imagePath: PersonalInformationAppPic,
    title: "Personal Information App",
    text: "Users can save the login credentials for websites they use in the app. They can edit the details at any time, but must enter the information into the app themselves.",
    url: "personalinformationapp",
    tags: ["Credentials", "Mobile app", "Java"],
  },
  {
    imagePath: InteractiveElectronics,
    title: "Interactive Electronics",
    text: "I developed this project for NOIT, reached the national round, and placed in the top six. It is a self-learning website where users can develop their electronics skills.",
    url: "interactiveelectronics",
    tags: ["JavaScript", "PHP", "HTML", "CSS", "Electronics"],
  },
  {
    imagePath: SafeEntrance,
    title: "Safe Entrance",
    text: "Safe Entrance is a software application designed to provide easy, controlled access to different rooms and properties, including homes, offices, and businesses.",
    url: "safeentrance",
    tags: ["Access control", "PHP", "MySQL", "HTML", "CSS"],
  },
  {
    imagePath: TreasureHunterImage,
    title: "Treasure Hunters",
    text: "Treasure Hunters is a game similar to Super Mario. Players can practice their orientation, focus, and observation skills while playing. It is suitable for children aged 7-11, as well as older players.",
    url: "treasurehunters",
    tags: ["JavaScript", "HTML", "CSS", "Platform game"],
  },
  {
    imagePath: CinemaManagementSystem,
    title: "Cinema Management System",
    text: "This cinema management system handles theaters, films, and tickets, and supports different user types with different privileges.",
    url: "cinemamanagementsystem",
    tags: ["C++", "OOP"],
  },
  {
    imagePath: PlaneShooterGame,
    title: "Plane Shooter Game",
    text: "I made Plane Shooter Game in Grade 10 as an evolution of my previous project. It uses more advanced techniques, and the graphics are designed around aiming at targets.",
    url: "planeshootergame",
    tags: ["Python", "Pygame"],
  },
  {
    imagePath: MultiplayerCarGame,
    title: "Multiplayer Car Game",
    text: "This project was made at the end of Grade 10. Two players each control a car and compete to survive as long as possible without crashing into objects falling from above.",
    url: "multiplayercargame",
    tags: ["Python", "Pygame"],
  },

  {
    imagePath: BankSAAS,
    title: "Bank SaaS",
    text: "This application is similar to a simplified banking system. It stores user information, such as names and account balances.",
    url: "banksaas",
    tags: ["Java", "SaaS"],
  },
  {
    imagePath: AwesomeCarGame,
    title: "Awesome Car Game",
    text: "This project was made for the end of the first semester of Grade 11. One player controls a car and tries to survive as long as possible without crashing into objects falling from above.",
    url: "awesomecargame",
    tags: ["Java", "Racing game"],
  },
  {
    imagePath: UniversityCoursesManagementSystem,
    title: "University Courses Management System",
    text: "This university course management system manages courses, students, and instructors. It supports multiple roles and allows students and instructors to be added.",
    url: "unicoursesmanagementsystem",
    tags: ["C++", "OOP"],
  },
];

// Shown on the home page, in this order. To feature another project, use its
// `url` from the list above. `highlight` is the badge (`badge` picks its icon:
// "award", "new" or "mentorship") and `summary` the text on the card.
// `imagePath` is optional: it replaces the project's image on the card.
export const featuredProjects = [
  {
    url: "neuralweather",
    highlight: "Newest project · 2026",
    badge: "new",
    summary:
      "Predicts temperatures across Bulgaria on an interactive map, using neural networks trained on historical ERA5 weather data.",
  },
  {
    url: "blindhelper",
    highlight: "NOIT 2023 · 3rd nationally",
    badge: "award",
    summary:
      "A mobile app for people with visual impairments that tells them what is in front of them and guides them to objects with voice feedback.",
  },
  {
    url: "smartdevicesmanagementsystem",
    highlight: "SAP Mentorship Program",
    badge: "mentorship",
    // The app's dashboard reads better in a small card than the wide banner.
    imagePath: SmartDevicesDashboard,
    summary:
      "Remotely control and monitor connected smart devices: their locations, current states, recent activity and network information.",
  },
];
