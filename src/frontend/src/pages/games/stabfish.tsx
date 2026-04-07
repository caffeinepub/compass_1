import { GamePage } from "../../components/GamePage";

export function StabfishPage() {
  return (
    <GamePage
      title="Stabfish & Chill"
      url="https://stabfishandchill.io"
      description="Underwater knife fight survival"
      tags={["io", "multiplayer", "underwater", "action"]}
      controls="Move with WASD or mouse. Stab other fish with your weapon. Survive the longest."
    />
  );
}
