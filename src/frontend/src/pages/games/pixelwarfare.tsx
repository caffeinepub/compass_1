import { GamePage } from "../../components/GamePage";

export function PixelWarfarePage() {
  return (
    <GamePage
      title="Pixel Warfare"
      url="https://pixelwarfare.io"
      description="Pixel art warfare multiplayer"
      tags={["io", "multiplayer", "pixel", "shooter"]}
      controls="WASD to move. Mouse to aim and shoot. Capture objectives and eliminate enemy players."
    />
  );
}
