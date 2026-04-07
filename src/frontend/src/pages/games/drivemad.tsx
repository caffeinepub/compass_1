import { GamePage } from "../../components/GamePage";

export function DriveMadPage() {
  return (
    <GamePage
      title="Drive Mad"
      url="https://drivemad.com"
      description="Physics-based driving challenge game"
      tags={["physics", "driving", "casual", "challenge"]}
      controls="Hold to accelerate, release to brake, balance your vehicle"
    />
  );
}
