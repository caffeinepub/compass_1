import { GamePage } from "../../components/GamePage";

export function GridlandPage() {
  return (
    <GamePage
      title="Gridland"
      url="https://gridland.io"
      description="Grid-based resource management game"
      tags={["io", "strategy", "grid", "casual"]}
      controls="Click grid cells to collect resources. Build structures and manage your territory strategically."
    />
  );
}
