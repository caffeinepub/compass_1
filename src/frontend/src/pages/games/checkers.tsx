import { GamePage } from "../../components/GamePage";

export function CheckersioPage() {
  return (
    <GamePage
      title="Checkers.io"
      url="https://checkers.io"
      description="Classic checkers/draughts online"
      tags={["classic", "strategy", "board", "multiplayer"]}
      controls="Click your piece then click the destination. Jump over opponent pieces to capture them."
    />
  );
}
