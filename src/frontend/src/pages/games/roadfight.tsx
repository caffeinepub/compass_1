import { GamePage } from "../../components/GamePage";

export function RoadfightPage() {
  return (
    <GamePage
      title="Road Fight"
      url="https://roadfight.io"
      description="Road rage vehicular combat game"
      tags={["io", "action", "cars", "combat"]}
      controls="Arrow keys or WASD to drive, collect weapons and ram enemies"
    />
  );
}
