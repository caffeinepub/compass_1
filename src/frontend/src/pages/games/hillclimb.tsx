import { GamePage } from "../../components/GamePage";

export function HillClimbPage() {
  return (
    <GamePage
      title="Hill Climb Racing"
      url="https://hillclimbracing.io"
      description="Hill climb vehicle physics game"
      tags={["racing", "physics", "casual", "challenge"]}
      controls="Right arrow or D to accelerate. Left arrow or A to brake. Balance your vehicle on hills."
    />
  );
}
