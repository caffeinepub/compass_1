import { GamePage } from "../../components/GamePage";

export function AirmenPage() {
  return (
    <GamePage
      title="Airmen.io"
      url="https://airmen.io"
      description="Multiplayer air battle with planes"
      tags={["io", "multiplayer", "flying", "action"]}
      controls="WASD or Arrow keys to fly, Click to fire"
    />
  );
}
