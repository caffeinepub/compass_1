import { GamePage } from "../../components/GamePage";

export function PoxelPage() {
  return (
    <GamePage
      title="Poxel.io"
      url="https://poxel.io"
      description="Fast-paced multiplayer pixel battle arena"
      tags={["io", "multiplayer", "action", "pixel"]}
      controls="WASD/Arrow Keys to move, Click to shoot"
    />
  );
}
