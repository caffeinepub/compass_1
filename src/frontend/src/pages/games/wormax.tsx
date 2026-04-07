import { GamePage } from "../../components/GamePage";

export function WormaxPage() {
  return (
    <GamePage
      title="Wormax.io"
      url="https://wormax.io"
      description="Grow your worm by eating orbs and defeating enemies"
      tags={["io", "multiplayer", "snake", "growth"]}
      controls="Mouse to steer, Click or Space to boost speed"
    />
  );
}
