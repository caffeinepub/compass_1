import { GamePage } from "../../components/GamePage";

export function WormmatePage() {
  return (
    <GamePage
      title="Wormate.io"
      url="https://wormate.io"
      description="Colorful snake-style IO game with power-ups"
      tags={["io", "multiplayer", "snake"]}
      controls="Mouse to steer, Click to boost, collect power-ups"
    />
  );
}
