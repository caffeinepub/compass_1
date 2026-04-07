import { GamePage } from "../../components/GamePage";

export function SubwaySurfersPage() {
  return (
    <GamePage
      title="Subway Surfers"
      url="https://subwaysurfers.io"
      description="Surf the subway tracks in this endless runner"
      tags={["runner", "endless", "casual"]}
      controls="Arrow keys or swipe to dodge trains, jump, and roll"
    />
  );
}
