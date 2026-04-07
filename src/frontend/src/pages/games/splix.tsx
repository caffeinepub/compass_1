import { GamePage } from "../../components/GamePage";

export function Splix2Page() {
  return (
    <GamePage
      title="Splix.io"
      url="https://splix.io"
      description="Capture territory by expanding your zone"
      tags={["io", "multiplayer", "territory", "strategy"]}
      controls="Arrow keys or WASD to move and claim territory"
    />
  );
}
