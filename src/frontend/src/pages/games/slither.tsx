import { GamePage } from "../../components/GamePage";

export function SlitherPage() {
  return (
    <GamePage
      title="Slither.io"
      url="https://slither.io"
      description="Classic snake-style multiplayer game, eat orbs to grow"
      tags={["io", "multiplayer", "snake", "classic"]}
      controls="Mouse to steer, Click/Space to boost"
    />
  );
}
