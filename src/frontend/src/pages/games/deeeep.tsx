import { GamePage } from "../../components/GamePage";

export function DeeeepPage() {
  return (
    <GamePage
      title="Deeeep.io"
      url="https://deeeep.io"
      description="Evolve your ocean creature in a deep sea world"
      tags={["io", "multiplayer", "evolution", "ocean"]}
      controls="Mouse to move, Click to boost, W to hide in terrain"
    />
  );
}
