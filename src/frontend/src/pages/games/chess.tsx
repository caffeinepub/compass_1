import { GamePage } from "../../components/GamePage";

export function ChessioPage() {
  return (
    <GamePage
      title="Chess.io"
      url="https://chess.io"
      description="Multiplayer online chess"
      tags={["chess", "strategy", "classic", "multiplayer"]}
      controls="Click a piece to select it, then click the destination square. Challenge players worldwide."
    />
  );
}
