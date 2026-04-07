import { GamePage } from "../../components/GamePage";

export function AgarPage() {
  return (
    <GamePage
      title="Agar.io"
      url="https://agar.io"
      description="Original cell-eating multiplayer IO game"
      tags={["io", "multiplayer", "strategy", "classic"]}
      controls="Mouse to move, Space to split, W to eject mass"
    />
  );
}
