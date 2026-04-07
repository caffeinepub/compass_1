import { GamePage } from "../../components/GamePage";

export function DiepPage() {
  return (
    <GamePage
      title="Diep.io"
      url="https://diep.io"
      description="Level up your tank and destroy other players"
      tags={["io", "multiplayer", "tanks", "shooter", "classic"]}
      controls="WASD to move, Mouse to aim, Left Click to shoot"
    />
  );
}
