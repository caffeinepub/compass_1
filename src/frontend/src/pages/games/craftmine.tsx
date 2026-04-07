import { GamePage } from "../../components/GamePage";

export function CraftmineioPage() {
  return (
    <GamePage
      title="Craftmine.io"
      url="https://craftmine.io"
      description="Minecraft-inspired crafting IO game"
      tags={["io", "multiplayer", "crafting", "sandbox"]}
      controls="WASD to move, mine blocks with click, craft and build to survive"
    />
  );
}
