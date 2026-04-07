import { GamePage } from "../../components/GamePage";

export function YohohoPage() {
  return (
    <GamePage
      title="Yohoho.io"
      url="https://yohoho.io"
      description="Pirate battle royale on floating islands"
      tags={["io", "multiplayer", "pirate", "battle royale"]}
      controls="Move with mouse or WASD. Click or auto-swing sword. Be the last pirate standing."
    />
  );
}
