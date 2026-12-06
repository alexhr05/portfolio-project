import React from "react";
import AIModelMaker from "../Images/AIModelMaker.webp";
import AIModelMakerModelCharacteristics from "../Images/AIModelMakerModelCharacteristics.webp";
import ReactLogo from "../Images/React.svg";
import PythonLogo from "../Images/Python.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";

function AIModelMakerPage() {
  return (
    <ProjectDetailsLayout
      title="AI Model Maker"
      heroImage={AIModelMaker}
      achievement="NOIT 2024 – participant"
      sourceCodeUrl="https://github.com/MihailDimitrov1235/ai-model-maker"
      overview={[
        "I built this desktop app together with a school friend for NOIT 2024 (the repository is on his GitHub). My part was mainly the interface: the dataset pages for importing, labeling, browsing and filtering data, the Learning page, the home page, and the Bulgarian and English translations.",
        "Today, we are witnessing a boom in information technology, data processing, and the use of artificial intelligence (AI), which are becoming key elements in improving a wide variety of processes. Driven by the unlimited potential of technology, the idea of applications that not only process data but also automate the creation of AI models is an important and innovative element in the development of the software industry.",
        "The application can quickly and efficiently analyze large volumes of data. A neural network can then be trained to predict a result or a specific value based on the input information provided. The application is designed to be user-friendly, allowing users to easily navigate through the different functionalities and features. It provides a seamless experience for users to upload datasets, train models, and evaluate predictions.",
      ]}
      technologies={[
        { name: "React", category: "Frontend", image: ReactLogo },
        { name: "Python", category: "Backend", image: PythonLogo },
        {
          name: "AI / Machine Learning",
          category: "Model training",
          icon: <PsychologyOutlinedIcon sx={{ color: "#7c3aed", fontSize: 24 }} />,
        },
        {
          name: "Data processing",
          category: "Analytics",
          icon: <BarChartOutlinedIcon sx={{ color: "#0284c7", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Analyze datasets",
          description: "Process large volumes of data for model training.",
        },
        {
          title: "Create and train AI models",
          description: "Build and train neural networks using the provided data.",
        },
        {
          title: "Evaluate predictions",
          description: "Use trained models to predict a result or value.",
        },
      ]}
      screenshots={[
        { image: AIModelMaker, caption: "Home page" },
        {
          image: AIModelMakerModelCharacteristics,
          caption: "Page with a trained model",
        },
      ]}
      dateRange="November 2023 - March 2024"
      duration="5 months"
    />
  );
}

export default AIModelMakerPage;
