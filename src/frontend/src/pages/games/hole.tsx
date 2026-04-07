import { GamePage } from "../../components/GamePage";

export function HolePage() {
  return (
    <GamePage
      title="Hole.io"
      url="https://hole.io"
      description="Grow your black hole by swallowing the city"
      tags={["io", "multiplayer", "action", "casual"]}
      controls="Mouse drag or WASD to move your hole"
    />
  );
}
