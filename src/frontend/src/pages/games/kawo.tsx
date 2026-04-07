import { GamePage } from "../../components/GamePage";

export function KawoPage() {
  return (
    <GamePage
      title="Kawo.io"
      url="https://kawo.io"
      description="Browser-based kawo multiplayer game"
      tags={["io", "multiplayer", "action"]}
      controls="Mouse to aim and interact, WASD to move"
    />
  );
}
