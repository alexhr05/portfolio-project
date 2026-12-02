import React from "react";
import NeuralWeatherArchitechture from "../Images/NeuralWeatherArchitechture.jpg";
import NeuralWeatherColdTemp from "../Images/NeuralWeatherColdTemp.jpg";
import NeuralWeatherHotTemp from "../Images/NeuralWeatherHotTemp.jpg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";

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
        { name: "Python", category: "Data and backend" },
        { name: "Keras / TensorFlow", category: "Neural network models" },
        { name: "FastAPI", category: "Prediction API" },
        { name: "ERA5 / CDS", category: "Historical weather data" },
        { name: "Leaflet", category: "Interactive map" },
        { name: "PyArrow / Parquet", category: "Data storage" },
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
