import { GamePage } from "../../components/GamePage";

export function FruitNinjaPage() {
  return (
    <GamePage
      title="Fruit Ninja"
      url="https://fruitninja.io"
      description="Slice fruit and avoid bombs"
      tags={["casual", "arcade", "reflex"]}
      controls="Swipe or drag mouse across fruit to slice — avoid the bombs"
    />
  );
}
