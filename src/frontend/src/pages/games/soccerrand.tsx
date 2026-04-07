import { GamePage } from "../../components/GamePage";

export function SoccerRandomPage() {
  return (
    <GamePage
      title="Soccer Random"
      url="https://soccer-random.com"
      description="Random physics-based soccer game"
      tags={["sports", "physics", "funny", "2-player"]}
      controls="Player 1: W to jump/kick. Player 2: Up Arrow to jump/kick"
    />
  );
}
