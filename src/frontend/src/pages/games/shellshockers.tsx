import { GamePage } from "../../components/GamePage";

export function ShellshockersPage() {
  return (
    <GamePage
      title="Shell Shockers"
      url="https://shellshock.io"
      description="Egg-based FPS multiplayer game"
      tags={["io", "multiplayer", "fps", "shooter"]}
      controls="WASD to move, Mouse to aim, Click to shoot, Space to jump, E to crack"
    />
  );
}
