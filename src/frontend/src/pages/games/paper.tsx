import { GamePage } from "../../components/GamePage";

export function PaperPage() {
  return (
    <GamePage
      title="Paper.io"
      url="https://paper.io"
      description="Capture territory by drawing squares"
      tags={["io", "multiplayer", "territory", "strategy"]}
      controls="Arrow keys or WASD to move"
    />
  );
}
