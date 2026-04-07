import { GamePage } from "../../components/GamePage";

export function Vs1Page() {
  return (
    <GamePage
      title="1v1.lol"
      url="https://1v1.lol"
      description="Build and battle 1v1 competitive game"
      tags={["io", "multiplayer", "competitive", "battle royale"]}
      controls="WASD to move, Click to shoot, Q/E/F/V to build"
    />
  );
}
