import { GamePage } from "../../components/GamePage";

export function CurveioPage() {
  return (
    <GamePage
      title="Curve.io"
      url="https://curve.io"
      description="Draw curves and trap opponents"
      tags={["io", "multiplayer", "strategy", "curve"]}
      controls="Arrow keys or A/D to steer your curve"
    />
  );
}
