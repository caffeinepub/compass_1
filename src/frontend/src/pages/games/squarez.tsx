import { GamePage } from "../../components/GamePage";

export function SquarezPage() {
  return (
    <GamePage
      title="Squarez.io"
      url="https://squarez.io"
      description="Square-based territory capture game"
      tags={["io", "multiplayer", "strategy"]}
      controls="Mouse to move and draw territory, avoid other players"
    />
  );
}
