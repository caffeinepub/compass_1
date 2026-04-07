import { GamePage } from "../../components/GamePage";

export function ThunderboltPage() {
  return (
    <GamePage
      title="Thunderbolt.io"
      url="https://thunderbolt.io"
      description="Lightning-fast multiplayer arena"
      tags={["io", "multiplayer", "action", "arena"]}
      controls="WASD to move, Mouse to aim, Click to attack"
    />
  );
}
