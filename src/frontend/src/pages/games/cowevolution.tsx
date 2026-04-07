import { GamePage } from "../../components/GamePage";

export function CowEvolutionPage() {
  return (
    <GamePage
      title="Cow Evolution"
      url="https://cowevolution.io"
      description="Merge cows and evolve your herd"
      tags={["idle", "merge", "casual", "funny"]}
      controls="Drag and drop matching cows to merge them. Evolve into new species and fill the pasture."
    />
  );
}
