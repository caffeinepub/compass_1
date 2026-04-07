import { GamePage } from "../../components/GamePage";

export function CactusPage() {
  return (
    <GamePage
      title="Cactus.io"
      url="https://cactus.io"
      description="Dodge obstacles as a cactus"
      tags={["casual", "arcade", "dodge", "funny"]}
      controls="Arrow keys or WASD to move. Dodge incoming obstacles and survive as long as possible."
    />
  );
}
