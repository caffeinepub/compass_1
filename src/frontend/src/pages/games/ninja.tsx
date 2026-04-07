import { GamePage } from "../../components/GamePage";

export function NinjaioPage() {
  return (
    <GamePage
      title="Ninja.io"
      url="https://ninja.io"
      description="Fast ninja battle arena IO game"
      tags={["io", "multiplayer", "ninja", "action"]}
      controls="WASD to move. Mouse to aim and throw shurikens. Wall-jump and dash to outmaneuver enemies."
    />
  );
}
