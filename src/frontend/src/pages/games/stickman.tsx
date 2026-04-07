import { GamePage } from "../../components/GamePage";

export function StickmanHookPage() {
  return (
    <GamePage
      title="Stickman Hook"
      url="https://stickman-hook.com"
      description="Swing through levels with a grappling hook"
      tags={["casual", "platform", "physics"]}
      controls="Click or tap to shoot hook and swing"
    />
  );
}
