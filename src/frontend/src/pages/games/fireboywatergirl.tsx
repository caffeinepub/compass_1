import { GamePage } from "../../components/GamePage";

export function FireboyWatergirlPage() {
  return (
    <GamePage
      title="Fireboy and Watergirl"
      url="https://fireboy-watergirl.com"
      description="Classic co-op platform puzzle game"
      tags={["co-op", "puzzle", "platform", "classic"]}
      controls="Fireboy: Arrow keys. Watergirl: WASD. Reach your matching exit"
    />
  );
}
