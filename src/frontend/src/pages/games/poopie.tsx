import { GamePage } from "../../components/GamePage";

export function PoopioPage() {
  return (
    <GamePage
      title="Poopie.io"
      url="https://poopie.io"
      description="Fly around and avoid obstacles in this casual game"
      tags={["io", "multiplayer", "casual", "funny"]}
      controls="Mouse or tap to control flight direction"
    />
  );
}
