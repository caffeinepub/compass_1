import { GamePage } from "../../components/GamePage";

export function ZombsPage() {
  return (
    <GamePage
      title="Zombs.io"
      url="https://zombs.io"
      description="Base-building zombie survival IO game"
      tags={["io", "multiplayer", "survival", "strategy"]}
      controls="WASD to move, Click to attack or place, E to interact"
    />
  );
}
