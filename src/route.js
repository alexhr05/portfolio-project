import RootLayout from "./Components/RootLayout";
import Projects from "./Pages/Projects";
import Main from "./Pages/Main";
import AIModelMakerPage from "./Pages/AIModelMakerPage";
import PersonalInformationCredentialsPage from "./Pages/PersonalInformationCredentialsPage";
import BlindHelperPage from "./Pages/BlindHelperPage";
import InteractiveElectronicsPage from "./Pages/InteractiveElectronicsPage";
import SafeEntrancePage from "./Pages/SafeEntrancePage";
import TreasureHuntersPage from "./Pages/TreasureHuntersPage";
import MultiplayerCarGamePage from "./Pages/MultiplayerCarGamePage";
import PlaneShooterGamePage from "./Pages/PlaneShooterGamePage";
import AwesomeCarGamePage from "./Pages/AwesomeCarGamePage";
import BankSAASPage from "./Pages/BankSAASPage";
import RestaruantManagementSystemPage from "./Pages/RestaruantManagementSystemPage";
import CinemaManagementSystemPage from "./Pages/CinemaManagementSystemPage";
import SmartDevicesManagementSystemPage from "./Pages/SmartDevicesManagementSystemPage";
import NeuralWeatherPage from "./Pages/NeuralWeatherPage";
import UniversityCoursesManagementSystemPage from "./Pages/UniversityCoursesManagementSystemPage";
import NotFoundPage from "./Pages/NotFoundPage";

const routes = [
  {
    element: <RootLayout />,
    // On a crash the router replaces RootLayout, so the error page gets its own frame.
    errorElement: (
      <RootLayout>
        <NotFoundPage />
      </RootLayout>
    ),
    children: [
      {
        path: "/",
        element: <Main />,
      },
      {
        path: "/main",
        element: <Main />,
      },

      {
        path: "/projects",
        children: [
          {
            path: "",
            element: <Projects />,
          },
          {
            path: "aimodelmaker",
            element: <AIModelMakerPage />,
          },
          {
            path: "personalinformationapp",
            element: <PersonalInformationCredentialsPage />,
          },
          {
            path: "blindhelper",
            element: <BlindHelperPage />,
          },
          {
            path: "banksaas",
            element: <BankSAASPage />,
          },
          {
            path: "awesomecargame",
            element: <AwesomeCarGamePage />,
          },
          {
            path: "multiplayercargame",
            element: <MultiplayerCarGamePage />,
          },
          {
            path: "planeshootergame",
            element: <PlaneShooterGamePage />,
          },
          {
            path: "interactiveelectronics",
            element: <InteractiveElectronicsPage />,
          },
          {
            path: "safeentrance",
            element: <SafeEntrancePage />,
          },
          {
            path: "treasurehunters",
            element: <TreasureHuntersPage />,
          },
          {
            path: "restaurantmanagementsystem",
            element: <RestaruantManagementSystemPage />,
          },
          {
            path: "cinemamanagementsystem",
            element: <CinemaManagementSystemPage />,
          },
          {
            path: "smartdevicesmanagementsystem",
            element: <SmartDevicesManagementSystemPage />,
          },
          {
            path: "neuralweather",
            element: <NeuralWeatherPage />,
          },
          {
            path: "unicoursesmanagementsystem",
            element: <UniversityCoursesManagementSystemPage />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];

export default routes;
