import { GamePage } from "../../components/GamePage";

export function TennisRandomPage() {
  return (
    <GamePage
      title="Tennis Random"
      url="https://tennis-random.com"
      description="Random tennis physics challenge"
      tags={["sports", "physics", "funny", "2-player"]}
      controls="Player 1: W to swing. Player 2: Up Arrow to swing"
    />
  );
}
