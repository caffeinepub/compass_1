import { GamePage } from "../../components/GamePage";

export function TankTroublePage() {
  return (
    <GamePage
      title="Tank Trouble"
      url="https://tanktrouble.com"
      description="Classic tank maze battle game"
      tags={["classic", "multiplayer", "tanks", "maze"]}
      controls="Arrow keys to move. M to fire. Navigate the maze and destroy enemy tanks."
    />
  );
}
