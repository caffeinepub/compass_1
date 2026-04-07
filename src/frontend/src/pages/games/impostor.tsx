import { GamePage } from "../../components/GamePage";

export function AmongusNahPage() {
  return (
    <GamePage
      title="Impostor.io"
      url="https://impostor.io"
      description="Find the impostor in this browser-based social deduction game"
      tags={["io", "multiplayer", "social", "deduction"]}
      controls="WASD to move, E to interact, Report/Vote in meetings"
    />
  );
}
