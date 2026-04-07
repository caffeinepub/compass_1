import { GamePage } from "../../components/GamePage";

export function BomberfriendsPage() {
  return (
    <GamePage
      title="Bomber Friends"
      url="https://bomberfriends.io"
      description="Classic bomber style multiplayer game"
      tags={["io", "multiplayer", "action", "bomber"]}
      controls="Arrow Keys to move, Space to place bomb"
    />
  );
}
