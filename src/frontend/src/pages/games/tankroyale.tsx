import { GamePage } from "../../components/GamePage";

export function TankroyalePage() {
  return (
    <GamePage
      title="Tank Royale"
      url="https://tankroyale.io"
      description="Tank battle royale arena"
      tags={["io", "multiplayer", "tanks", "battle royale"]}
      controls="WASD to move, Mouse to aim turret, Click to shoot"
    />
  );
}
