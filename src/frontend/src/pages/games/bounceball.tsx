import { GamePage } from "../../components/GamePage";

export function BouncingBallPage() {
  return (
    <GamePage
      title="Bouncing Ball"
      url="https://bouncingball.io"
      description="Bounce your ball to the goal"
      tags={["casual", "puzzle", "bounce"]}
      controls="Click or tap to launch ball, aim for the target"
    />
  );
}
