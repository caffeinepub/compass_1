import { GamePage } from "../../components/GamePage";

export function TempleRunPage() {
  return (
    <GamePage
      title="Temple Run 2"
      url="https://templerun2.io"
      description="Endless runner through temple ruins"
      tags={["runner", "endless", "adventure", "mobile-style"]}
      controls="Swipe or arrow keys to turn, jump, and slide — outrun the demon monkeys"
    />
  );
}
