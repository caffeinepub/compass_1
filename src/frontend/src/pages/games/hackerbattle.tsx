import { GamePage } from "../../components/GamePage";

export function HackerbattlePage() {
  return (
    <GamePage
      title="Hacker Battle"
      url="https://hackerbattle.net"
      description="Hacker-themed browser game"
      tags={["hacker", "casual", "terminal", "strategy"]}
      controls="Type commands and click buttons to execute hacks. Outmaneuver rival hackers in cyberspace."
    />
  );
}
