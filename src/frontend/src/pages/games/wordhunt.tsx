import { GamePage } from "../../components/GamePage";

export function WordHuntPage() {
  return (
    <GamePage
      title="Word Hunt"
      url="https://wordhunt.io"
      description="Multiplayer word-finding game"
      tags={["io", "multiplayer", "word", "puzzle"]}
      controls="Drag across letters to form words. Find words faster than your opponents to score points."
    />
  );
}
