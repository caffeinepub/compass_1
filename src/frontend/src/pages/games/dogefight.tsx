import { GamePage } from "../../components/GamePage";

export function DogefightPage() {
  return (
    <GamePage
      title="Dogefight.io"
      url="https://dogefight.io"
      description="Aerial dogfight multiplayer game"
      tags={["io", "multiplayer", "flying", "shooter"]}
      controls="Mouse to aim and steer, Click to shoot"
    />
  );
}
