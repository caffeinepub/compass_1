import { GamePage } from "../../components/GamePage";

export function HamsterKombatPage() {
  return (
    <GamePage
      title="Hamster Kombat"
      url="https://hamster-kombat.io"
      description="Hamster combat clicker game"
      tags={["idle", "clicker", "funny", "casual"]}
      controls="Click to attack and earn coins. Upgrade your hamster to deal more damage."
    />
  );
}
