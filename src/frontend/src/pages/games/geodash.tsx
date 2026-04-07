import { GamePage } from "../../components/GamePage";

export function GeometryDashPage() {
  return (
    <GamePage
      title="Geometry Dash"
      url="https://geometrydash.io"
      description="Rhythm-based obstacle course game"
      tags={["platform", "music", "rhythm", "challenge"]}
      controls="Click, tap, or Space to jump — time your jumps to the music"
    />
  );
}
