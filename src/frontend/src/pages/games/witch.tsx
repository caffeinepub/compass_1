import { GamePage } from "../../components/GamePage";

export function WitchioPage() {
  return (
    <GamePage
      title="Witch.io"
      url="https://witch.io"
      description="Witchcraft battle arena IO game"
      tags={["io", "multiplayer", "magic", "action"]}
      controls="WASD to move, Mouse to aim, Click to cast spells"
    />
  );
}
