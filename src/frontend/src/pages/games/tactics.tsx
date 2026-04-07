import { GamePage } from "../../components/GamePage";

export function TacticsCorePage() {
  return (
    <GamePage
      title="Tactics.io"
      url="https://tactics.io"
      description="Turn-based tactics multiplayer game"
      tags={["io", "multiplayer", "tactics", "strategy"]}
      controls="Mouse to select units, Click to move and attack"
    />
  );
}
