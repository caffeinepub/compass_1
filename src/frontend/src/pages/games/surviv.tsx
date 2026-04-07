import { GamePage } from "../../components/GamePage";

export function SurvivoPage() {
  return (
    <GamePage
      title="Surviv.io"
      url="https://surviv.io"
      description="2D battle royale survival shooter"
      tags={["io", "multiplayer", "battle royale", "shooter"]}
      controls="WASD to move, Mouse to aim, Click to shoot, F to interact, R to reload"
    />
  );
}
