import { GamePage } from "../../components/GamePage";

export function CrossyRoadPage() {
  return (
    <GamePage
      title="Crossy Road"
      url="https://crossyroad.io"
      description="Cross the road hopping game"
      tags={["casual", "arcade", "endless", "funny"]}
      controls="Tap or arrow keys to hop forward, left, or right. Avoid cars, rivers, and trains."
    />
  );
}
