import { GamePage } from "../../components/GamePage";

export function ShootingGamesPage() {
  return (
    <GamePage
      title="Shooting Games"
      url="https://shootinggames.io"
      description="Collection of browser shooting games"
      tags={["shooter", "collection", "action"]}
      controls="Mouse to aim and shoot. WASD or arrow keys to move. Varies by game selected."
    />
  );
}
