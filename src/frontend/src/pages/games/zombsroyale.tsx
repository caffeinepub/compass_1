import { GamePage } from "../../components/GamePage";

export function ZombsRoyalePage() {
  return (
    <GamePage
      title="ZombsRoyale.io"
      url="https://zombsroyale.io"
      description="2D battle royale zombie survival"
      tags={["io", "multiplayer", "battle royale", "zombie"]}
      controls="WASD to move, Mouse to aim, Click to shoot, R to reload, E to pickup"
    />
  );
}
