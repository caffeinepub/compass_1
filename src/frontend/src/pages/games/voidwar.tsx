import { GamePage } from "../../components/GamePage";

export function VoidwarPage() {
  return (
    <GamePage
      title="Voidwar.io"
      url="https://voidwar.io"
      description="Void space warfare IO game"
      tags={["io", "multiplayer", "space", "strategy"]}
      controls="Mouse to navigate, Click to fire weapons"
    />
  );
}
