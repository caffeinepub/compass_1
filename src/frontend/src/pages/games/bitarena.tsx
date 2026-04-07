import { GamePage } from "../../components/GamePage";

export function BitarenaPage() {
  return (
    <GamePage
      title="Bitarena.io"
      url="https://bitarena.io"
      description="Pixel battle arena game"
      tags={["io", "multiplayer", "pixel", "arena"]}
      controls="WASD to move, Mouse to aim and shoot"
    />
  );
}
