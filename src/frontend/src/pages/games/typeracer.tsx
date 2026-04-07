import { GamePage } from "../../components/GamePage";

export function TypeRacerPage() {
  return (
    <GamePage
      title="TypeRacer"
      url="https://play.typeracer.com"
      description="Race by typing text quickly and accurately"
      tags={["typing", "racing", "multiplayer", "educational"]}
      controls="Type the displayed text as fast and accurately as possible to advance your race car."
    />
  );
}
