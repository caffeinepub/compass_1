import { GamePage } from "../../components/GamePage";

export function PolytrackPage() {
  return (
    <GamePage
      title="Polytrack"
      url="https://polytrack.io"
      description="Minimalist polygon racing game"
      tags={["io", "racing", "polygon", "casual"]}
      controls="Arrow keys or WASD to steer. Race on low-poly tracks and beat your best time."
    />
  );
}
