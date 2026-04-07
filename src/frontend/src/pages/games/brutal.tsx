import { GamePage } from "../../components/GamePage";

export function BrutalPage() {
  return (
    <GamePage
      title="Brutal.io"
      url="https://brutal.io"
      description="Spin your chain and eliminate other players"
      tags={["io", "multiplayer", "action"]}
      controls="Mouse to move and aim, Click to throw chain"
    />
  );
}
