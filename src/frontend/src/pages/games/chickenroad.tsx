import { GamePage } from "../../components/GamePage";

export function ChickenRoadPage() {
  return (
    <GamePage
      title="Chicken Road"
      url="https://chicken-road.io"
      description="Help the chicken cross the road safely"
      tags={["casual", "arcade", "reflex", "funny"]}
      controls="Tap or click to move the chicken forward. Avoid traffic and obstacles."
    />
  );
}
