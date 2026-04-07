import { GamePage } from "../../components/GamePage";

export function MonkeyTypePage() {
  return (
    <GamePage
      title="MonkeyType"
      url="https://monkeytype.com"
      description="Minimalist typing speed test"
      tags={["typing", "speed", "educational", "casual"]}
      controls="Type the words shown on screen. Press Tab to restart. Track your WPM and accuracy."
    />
  );
}
