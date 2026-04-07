import { GamePage } from "../../components/GamePage";

export function AngelicksPage() {
  return (
    <GamePage
      title="Angelicks"
      url="https://angelicks.io"
      description="Angel-themed battle arena game"
      tags={["io", "multiplayer", "fantasy", "action"]}
      controls="WASD to move, mouse to aim, click to attack enemies"
    />
  );
}
