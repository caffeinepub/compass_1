import { GamePage } from "../../components/GamePage";

export function SkribblPage() {
  return (
    <GamePage
      title="Skribbl.io"
      url="https://skribbl.io"
      description="Online multiplayer drawing and guessing game"
      tags={["io", "multiplayer", "drawing", "party"]}
      controls="Mouse to draw when it's your turn, Type to guess"
    />
  );
}
