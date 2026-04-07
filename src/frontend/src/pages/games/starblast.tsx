import { GamePage } from "../../components/GamePage";

export function StarblastPage() {
  return (
    <GamePage
      title="Starblast.io"
      url="https://starblast.io"
      description="Multiplayer space shooter with ship upgrades"
      tags={["io", "multiplayer", "space", "shooter"]}
      controls="Mouse to aim and move, Click to shoot, collect gems to upgrade"
    />
  );
}
