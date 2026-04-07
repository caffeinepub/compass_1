import { GamePage } from "../../components/GamePage";

export function Vs2Page() {
  return (
    <GamePage
      title="2v2.io"
      url="https://2v2.io"
      description="Team-based 2v2 multiplayer battles"
      tags={["io", "multiplayer", "team"]}
      controls="WASD to move, Mouse to aim and shoot"
    />
  );
}
