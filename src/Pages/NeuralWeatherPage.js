import React from "react";
import NeuralWeatherArchitechture from "../Images/NeuralWeatherArchitechture.jpg";
import NeuralWeatherColdTemp from "../Images/NeuralWeatherColdTemp.jpg";
import NeuralWeatherHotTemp from "../Images/NeuralWeatherHotTemp.jpg";
import PythonLogo from "../Images/Python.svg";
import KerasLogo from "../Images/Keras.svg";
import TensorFlowLogo from "../Images/TensorFlow.svg";
import FastAPILogo from "../Images/FastAPI.svg";
import LeafletLogo from "../Images/Leaflet.svg";
import ApacheArrowLogo from "../Images/ApacheArrow.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import CloudDownloadOutlinedIcon from "@mui/icons-material/CloudDownloadOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";

function NeuralWeatherPage() {
  return (
    <ProjectDetailsLayout
      title="Neural Weather"
      heroImage={NeuralWeatherHotTemp}
      duration="About 2 months"
      dateRange="April 2026 - June 2026"
      sourceCodeUrl="https://github.com/alexhr05/neural-weather"
      overview={[
        "Neural Weather is an interactive temperature-prediction application for Bulgaria. It combines a browser-based map with neural network models trained on historical ERA5 weather data. I work together with a team of two colleagues to develop the application, which is built with Python, Keras, FastAPI.",
        "An offline data pipeline downloads and formats regional ERA5 data, calculates statistical parameters, and trains Keras models. FastAPI loads the resulting models and exposes prediction endpoints, while the client renders the predicted temperature as a Leaflet map contour.",
      ]}
      technologies={[
        {
          name: "Python",
          category: "Data and backend",
          image: PythonLogo,
        },
        {
          name: "Keras",
          category: "Neural network framework",
          image: KerasLogo,
        },
        {
          name: "TensorFlow",
          category: "Machine learning framework",
          image: TensorFlowLogo,
        },
        {
          name: "FastAPI",
          category: "Prediction API",
          image: FastAPILogo,
        },
        {
          name: "ERA5 / CDS",
          category: "Historical weather data",
          icon: <CloudDownloadOutlinedIcon sx={{ color: "#0284c7", fontSize: 24 }} />,
        },
        {
          name: "Leaflet",
          category: "Interactive map",
          image: LeafletLogo,
        },
        {
          name: "Apache Arrow (PyArrow)",
          category: "Data processing",
          image: ApacheArrowLogo,
        },
        {
          name: "Parquet",
          category: "Columnar data format",
          icon: <StorageOutlinedIcon sx={{ color: "#7c3aed", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Map-based temperature predictions",
          description: "Select a date and time to visualize predicted temperatures across Bulgaria.",
        },
        {
          title: "Offline model-training pipeline",
          description: "Download ERA5 data, format features, normalize values, and train regional models.",
        },
        {
          title: "Multiple trained models",
          description: "Choose a saved Keras model when requesting a prediction.",
        },
        {
          title: "Temperature contour legend",
          description: "Compare minimum and maximum predicted temperatures directly on the map.",
        },
      ]}
      screenshots={[
        {
          image: NeuralWeatherHotTemp,
          caption: "Summer temperature prediction",
        },
        {
          image: NeuralWeatherColdTemp,
          caption: "Winter temperature prediction",
        },
        {
          image: NeuralWeatherArchitechture,
          caption: "Neural network architecture diagram",
        },
      ]}
    />
  );
}

export default NeuralWeatherPage;
