import { GamePage } from "../../components/GamePage";

export function BasketRandPage() {
  return (
    <GamePage
      title="Basketball Random"
      url="https://basket-random.com"
      description="Wacky random basketball physics game"
      tags={["sports", "physics", "funny", "2-player"]}
      controls="Player 1: W to jump. Player 2: Up Arrow to jump"
    />
  );
}
