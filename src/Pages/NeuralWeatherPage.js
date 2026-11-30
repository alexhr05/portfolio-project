import React from "react";
import MultiplayerCarGamePlay from "../Images/MultiplayerCarGamePlay.PNG";
import MultiplayerCarGameResults from "../Images/multiplayerCarGameWinLose.PNG";
import MultiplayerCarGameCover from "../Images/multiplayerCarGame.PNG";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";

function NeuralWeatherPage() {
  return (
    <ProjectDetailsLayout
      title="Neural Weather"
      heroImage={NeuralWeatherCover}
      heroImageOrientation="portrait"
      duration="About 2 months"
      dateRange="April 2026 - June 2026"
      sourceCodeUrl="https://github.com/alexhr05/neural-weather"
      overview={[
        "Neural Weather is a machine learning project that predicts weather patterns using neural networks. It analyzes historical weather data to make accurate forecasts.",
        "The project uses Python and TensorFlow for building and training the neural network models. It processes large datasets to improve prediction accuracy.",
      ]}
      technologies={[
        { name: "Python", category: "Backend" },
        { name: "TensorFlow", category: "Machine learning framework" },
        { name: "Collision detection", category: "Game mechanics" },
        { name: "Score and time tracking", category: "Gameplay systems" },
      ]}
      features={[
        {
          title: "Two-player racing",
          description:
            "Two players compete in the same round, with each player's score tracked separately.",
        },
        {
          title: "Avoid traffic and obstacles",
          description:
            "Dodge cars and objects on the road to stay in the game longer.",
        },
        {
          title: "Score and timer display",
          description:
            "Follow both players' scores and the elapsed time during gameplay.",
        },
        {
          title: "Round results screen",
          description:
            "When the round ends, the game shows which player won and which player lost.",
        },
      ]}
      screenshots={[
        {
          image: MultiplayerCarGamePlay,
          caption: "Two-player race in progress",
          orientation: "portrait",
        },
        {
          image: MultiplayerCarGameResults,
          caption: "Winner and loser results screen",
          orientation: "portrait",
        },
      ]}
    />
  );
}

export default NeuralWeatherPage;
