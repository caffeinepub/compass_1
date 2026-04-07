import { GamePage } from "../../components/GamePage";

export function FallGuysioPage() {
  return (
    <GamePage
      title="Fall Guys.io"
      url="https://fall-guys.io"
      description="Fall Guys-style obstacle elimination game"
      tags={["io", "multiplayer", "platform", "funny"]}
      controls="WASD to run, Space to jump, Shift to dive — last player standing wins"
    />
  );
}
