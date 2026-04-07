import { GamePage } from "../../components/GamePage";

export function MazmorrPage() {
  return (
    <GamePage
      title="Mazmorra.io"
      url="https://mazmorra.io"
      description="Dungeon crawl RPG IO game"
      tags={["io", "multiplayer", "rpg", "dungeon"]}
      controls="WASD to move. Click to attack. Explore the dungeon, collect loot, and level up."
    />
  );
}
