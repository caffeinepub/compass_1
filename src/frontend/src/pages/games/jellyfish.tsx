import { GamePage } from "../../components/GamePage";

export function JellyfishPage() {
  return (
    <GamePage
      title="Jellyf.io"
      url="https://jellyf.io"
      description="Jellyfish swarm multiplayer game"
      tags={["io", "multiplayer", "ocean", "casual"]}
      controls="Mouse to move, Click to dash"
    />
  );
}
