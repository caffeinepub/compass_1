import { GamePage } from "../../components/GamePage";

export function MinecraftClassicPage() {
  return (
    <GamePage
      title="Minecraft Classic"
      url="https://classic.minecraft.net"
      description="Official Minecraft Classic browser game"
      tags={["sandbox", "classic", "building", "adventure"]}
      controls="WASD to move, mouse to look, click to place/break blocks, E for inventory"
    />
  );
}
