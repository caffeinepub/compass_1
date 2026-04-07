import { GamePage } from "../../components/GamePage";

export function EvoWorldPage() {
  return (
    <GamePage
      title="EvoWorld"
      url="https://evoworld.io"
      description="Evolve from small creatures to apex predators"
      tags={["io", "multiplayer", "evolution", "survival"]}
      controls="WASD or arrow keys to move. Eat smaller creatures to grow. Avoid larger predators."
    />
  );
}
