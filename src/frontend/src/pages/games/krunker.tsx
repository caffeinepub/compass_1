import { GamePage } from "../../components/GamePage";

export function KrunkerPage() {
  return (
    <GamePage
      title="Krunker.io"
      url="https://krunker.io"
      description="Fast-paced multiplayer first-person shooter"
      tags={["io", "multiplayer", "fps", "shooter"]}
      controls="WASD to move, Mouse to aim, Click to shoot, Space to jump, Shift to slide"
    />
  );
}
