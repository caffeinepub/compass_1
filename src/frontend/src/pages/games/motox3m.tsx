import { GamePage } from "../../components/GamePage";

export function MotoX3mPage() {
  return (
    <GamePage
      title="Moto X3M"
      url="https://moto-x3m.io"
      description="Extreme motorcycle stunt racing"
      tags={["racing", "stunts", "physics", "challenge"]}
      controls="Up/Down arrows to accelerate and brake. Left/Right to tilt. Perform stunts mid-air."
    />
  );
}
