import { GamePage } from "../../components/GamePage";

export function BrawlioPage() {
  return (
    <GamePage
      title="Brawl.io"
      url="https://brawl.io"
      description="Fast-paced brawl multiplayer game"
      tags={["io", "multiplayer", "brawl", "action"]}
      controls="WASD to move, Mouse to aim, Click to brawl"
    />
  );
}
