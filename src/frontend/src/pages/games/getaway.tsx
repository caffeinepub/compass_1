import { GamePage } from "../../components/GamePage";

export function GetawayShootoutPage() {
  return (
    <GamePage
      title="Getaway Shootout"
      url="https://getaway-shootout.com"
      description="Race to the getaway vehicle while shooting enemies"
      tags={["multiplayer", "action", "shooting", "platform"]}
      controls="Player 1: WASD + G to shoot. Player 2: Arrow Keys + L to shoot"
    />
  );
}
