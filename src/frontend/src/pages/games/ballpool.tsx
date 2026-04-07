import { GamePage } from "../../components/GamePage";

export function BallPoolPage() {
  return (
    <GamePage
      title="8 Ball Pool"
      url="https://8ballpool.io"
      description="Online 8-ball pool billiards"
      tags={["sports", "pool", "billiards", "multiplayer"]}
      controls="Aim with mouse, adjust power with slider, click to shoot"
    />
  );
}
