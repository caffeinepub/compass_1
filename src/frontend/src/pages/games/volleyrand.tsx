import { GamePage } from "../../components/GamePage";

export function VolleyRandomPage() {
  return (
    <GamePage
      title="Volleyball Random"
      url="https://volleyball-random.com"
      description="Wacky volleyball physics game"
      tags={["sports", "physics", "funny", "2-player"]}
      controls="Player 1: W to jump. Player 2: Up Arrow to jump"
    />
  );
}
