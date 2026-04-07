import { GamePage } from "../../components/GamePage";

export function HexarPage() {
  return (
    <GamePage
      title="Hexar.io"
      url="https://hexar.io"
      description="Capture territory with hexagonal tiles"
      tags={["io", "multiplayer", "strategy", "territory"]}
      controls="Mouse to move, capture hexagons by surrounding them"
    />
  );
}
