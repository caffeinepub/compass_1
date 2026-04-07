import { GamePage } from "../../components/GamePage";

export function GarticioPage() {
  return (
    <GamePage
      title="Gartic.io"
      url="https://gartic.io"
      description="Draw and guess with friends"
      tags={["io", "multiplayer", "drawing", "social", "party"]}
      controls="Mouse to draw, Type guesses in the chat box"
    />
  );
}
