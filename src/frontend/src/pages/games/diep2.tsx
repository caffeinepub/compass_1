import { GamePage } from "../../components/GamePage";

export function Diep2Page() {
  return (
    <GamePage
      title="Diep2.io"
      url="https://diep2.io"
      description="Next-gen tank evolution IO game"
      tags={["io", "multiplayer", "tanks", "shooter"]}
      controls="WASD to move, Mouse to aim, Click to shoot, upgrade stats on level up"
    />
  );
}
