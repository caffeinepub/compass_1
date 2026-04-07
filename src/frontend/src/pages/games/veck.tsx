import { GamePage } from "../../components/GamePage";

export function VeckPage() {
  return (
    <GamePage
      title="Veck.io"
      url="https://veck.io"
      description="Vector-based multiplayer IO shooter"
      tags={["io", "multiplayer", "shooter"]}
      controls="WASD to move, Mouse to aim, Click to shoot"
    />
  );
}
