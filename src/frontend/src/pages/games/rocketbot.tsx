import { GamePage } from "../../components/GamePage";

export function RocketbotPage() {
  return (
    <GamePage
      title="Rocketbot"
      url="https://rocketbot.io"
      description="Rocket-powered bot battle arena"
      tags={["io", "multiplayer", "robots", "action"]}
      controls="WASD to move, mouse to aim and shoot, Space for rocket boost"
    />
  );
}
