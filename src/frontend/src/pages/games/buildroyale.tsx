import { GamePage } from "../../components/GamePage";

export function BuildRoyalePage() {
  return (
    <GamePage
      title="Build Royale"
      url="https://buildroyale.io"
      description="Build and battle in this royale"
      tags={["io", "multiplayer", "building", "battle royale"]}
      controls="WASD to move, mouse to aim and shoot, F to build walls and ramps"
    />
  );
}
