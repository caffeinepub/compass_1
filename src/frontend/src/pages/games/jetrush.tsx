import { GamePage } from "../../components/GamePage";

export function JetRushPage() {
  return (
    <GamePage
      title="Jet Rush"
      url="https://jetrush.io"
      description="Jet-powered speed racing game"
      tags={["io", "racing", "jets", "speed"]}
      controls="Arrow keys or WASD to steer your jet. Boost through checkpoints and outrace rivals."
    />
  );
}
