import { GamePage } from "../../components/GamePage";

export function AquaparkPage() {
  return (
    <GamePage
      title="Aquapark.io"
      url="https://aquapark.io"
      description="Water slide racing multiplayer game"
      tags={["io", "multiplayer", "casual", "racing"]}
      controls="Swipe or drag left/right to steer down the water slide. Knock rivals off to win."
    />
  );
}
