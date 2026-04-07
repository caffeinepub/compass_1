import { GamePage } from "../../components/GamePage";

export function HeliAttackPage() {
  return (
    <GamePage
      title="Heli Attack"
      url="https://heliattack.io"
      description="Helicopter attack combat game"
      tags={["action", "flying", "shooter"]}
      controls="Arrow keys to fly, Space or Z to shoot, collect power-ups"
    />
  );
}
