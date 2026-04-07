import { GamePage } from "../../components/GamePage";

export function WarbroPage() {
  return (
    <GamePage
      title="Warbro.io"
      url="https://warbro.io"
      description="War-themed multiplayer browser game"
      tags={["io", "multiplayer", "war", "action"]}
      controls="WASD to move, Mouse to aim, Click to fire"
    />
  );
}
