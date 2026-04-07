import { GamePage } from "../../components/GamePage";

export function BossFightPage() {
  return (
    <GamePage
      title="BossFight.io"
      url="https://bossfight.io"
      description="Team up to defeat epic bosses"
      tags={["io", "multiplayer", "rpg", "boss"]}
      controls="WASD to move. Mouse to aim and shoot. Coordinate with your team to bring down massive bosses."
    />
  );
}
