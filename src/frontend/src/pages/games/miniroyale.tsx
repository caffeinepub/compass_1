import { GamePage } from "../../components/GamePage";

export function MiniRoyalePage() {
  return (
    <GamePage
      title="Mini Royale"
      url="https://miniroyale.io"
      description="Minimal 3D battle royale shooter"
      tags={["io", "multiplayer", "3d", "battle royale"]}
      controls="WASD to move, mouse to aim, click to shoot, R to reload, Space to jump"
    />
  );
}
