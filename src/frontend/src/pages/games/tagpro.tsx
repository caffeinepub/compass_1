import { GamePage } from "../../components/GamePage";

export function TagproPage() {
  return (
    <GamePage
      title="TagPro"
      url="https://tagpro.gg"
      description="Capture the flag multiplayer ball game"
      tags={["io", "multiplayer", "sports", "ctf"]}
      controls="Arrow Keys or WASD to roll, capture the enemy flag"
    />
  );
}
