import { GamePage } from "../../components/GamePage";

export function FriendlyFirePage() {
  return (
    <GamePage
      title="Friendly Fire"
      url="https://friendlyfire.io"
      description="Team-based friendly fire action game"
      tags={["io", "multiplayer", "action", "team"]}
      controls="WASD to move. Mouse to aim and shoot. Work with your team — but watch your fire!"
    />
  );
}
