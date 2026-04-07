import { GamePage } from "../../components/GamePage";

export function KourPage() {
  return (
    <GamePage
      title="Kour.io"
      url="https://kour.io"
      description="First-person multiplayer IO shooter"
      tags={["io", "multiplayer", "fps", "3d"]}
      controls="WASD to move, Mouse to aim, Click to shoot, Space to jump"
    />
  );
}
