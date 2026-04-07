import { GamePage } from "../../components/GamePage";

export function NebulisPage() {
  return (
    <GamePage
      title="Nebulis.io"
      url="https://nebulis.io"
      description="Nebula-based space strategy game"
      tags={["io", "multiplayer", "space", "strategy"]}
      controls="Mouse to navigate, Click to command your fleet"
    />
  );
}
