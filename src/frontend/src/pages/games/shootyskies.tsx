import { GamePage } from "../../components/GamePage";

export function ShootySkiesPage() {
  return (
    <GamePage
      title="Shooty Skies"
      url="https://shootyskies.io"
      description="Aerial dogfight shooter game"
      tags={["action", "flying", "shooter", "arcade"]}
      controls="Mouse or touch to move your plane. Shoot automatically. Dodge enemy fire and collect power-ups."
    />
  );
}
