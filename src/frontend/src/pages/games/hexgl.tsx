import { GamePage } from "../../components/GamePage";

export function HexglPage() {
  return (
    <GamePage
      title="HexGL"
      url="https://hexgl.bkcore.com"
      description="Futuristic WebGL racing game"
      tags={["racing", "3d", "webgl", "fast"]}
      controls="Arrow keys to steer. Space to brake. Race at high speed on futuristic 3D tracks."
    />
  );
}
