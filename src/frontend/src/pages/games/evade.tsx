import { GamePage } from "../../components/GamePage";

export function EvadePage() {
  return (
    <GamePage
      title="Evade.io"
      url="https://evade.io"
      description="Dodge obstacles and survive the longest"
      tags={["io", "multiplayer", "dodge", "survival"]}
      controls="Mouse or Arrow Keys to move and dodge"
    />
  );
}
