import { GamePage } from "../../components/GamePage";

export function MoomooPage() {
  return (
    <GamePage
      title="MooMoo.io"
      url="https://moomoo.io"
      description="Gather resources and build your village"
      tags={["io", "multiplayer", "survival", "crafting"]}
      controls="WASD to move, Click to attack or build, Q to switch weapons"
    />
  );
}
