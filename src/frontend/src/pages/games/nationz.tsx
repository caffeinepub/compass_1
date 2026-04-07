import { GamePage } from "../../components/GamePage";

export function NationzPage() {
  return (
    <GamePage
      title="Nationz.io"
      url="https://nationz.io"
      description="Nation-building real-time strategy IO"
      tags={["io", "multiplayer", "strategy", "rts"]}
      controls="Mouse to select and command units, build structures, expand territory"
    />
  );
}
