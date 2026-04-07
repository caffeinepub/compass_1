import { GamePage } from "../../components/GamePage";

export function SandboxelsPage() {
  return (
    <GamePage
      title="Sandboxels"
      url="https://sandboxels.r74n.com"
      description="Falling sand simulation and element sandbox"
      tags={["sandbox", "simulation", "creative", "casual"]}
      controls="Select an element and click or drag to place it. Watch physics and reactions unfold."
    />
  );
}
