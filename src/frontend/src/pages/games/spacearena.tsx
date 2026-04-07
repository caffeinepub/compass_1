import { GamePage } from "../../components/GamePage";

export function SpacearenaPage() {
  return (
    <GamePage
      title="Spacearena.io"
      url="https://spacearena.io"
      description="Space arena shooter with upgrades"
      tags={["io", "multiplayer", "space", "shooter"]}
      controls="WASD to thrust, Mouse to aim, Click to shoot"
    />
  );
}
