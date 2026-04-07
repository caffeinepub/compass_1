import { SectionDivider, TerminalLine } from "@/components/TerminalPrompt";
import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export interface GameEntry {
  id: string;
  name: string;
  url: string;
  description: string;
  tags: string[];
  controls?: string;
}

export const GAME_LIST: GameEntry[] = [
  {
    id: "poxel",
    name: "Poxel.io",
    url: "https://poxel.io",
    description: "Fast-paced multiplayer pixel battle arena",
    tags: ["io", "multiplayer", "action", "pixel"],
  },
  {
    id: "veck",
    name: "Veck.io",
    url: "https://veck.io",
    description: "Vector-based multiplayer IO shooter",
    tags: ["io", "multiplayer", "shooter"],
  },
  {
    id: "kour",
    name: "Kour.io",
    url: "https://kour.io",
    description: "First-person multiplayer IO shooter",
    tags: ["io", "multiplayer", "fps", "3d"],
  },
  {
    id: "2v2",
    name: "2v2.io",
    url: "https://2v2.io",
    description: "Team-based 2v2 multiplayer battles",
    tags: ["io", "multiplayer", "team"],
  },
  {
    id: "1v1",
    name: "1v1.LOL",
    url: "https://1v1.lol",
    description: "Build and battle 1v1 competitive game",
    tags: ["io", "multiplayer", "competitive", "battle royale"],
  },
  {
    id: "krunker",
    name: "Krunker.io",
    url: "https://krunker.io",
    description: "Fast-paced multiplayer first-person shooter",
    tags: ["io", "multiplayer", "fps", "shooter"],
  },
  {
    id: "shellshockers",
    name: "Shell Shockers",
    url: "https://shellshock.io",
    description: "Egg-based FPS multiplayer game",
    tags: ["io", "multiplayer", "fps", "shooter"],
  },
  {
    id: "zombs",
    name: "Zombs.io",
    url: "https://zombs.io",
    description: "Base-building zombie survival IO game",
    tags: ["io", "multiplayer", "survival", "strategy"],
  },
  {
    id: "moomoo",
    name: "MooMoo.io",
    url: "https://moomoo.io",
    description: "Gather resources and build your village",
    tags: ["io", "multiplayer", "survival", "crafting"],
  },
  {
    id: "brutal",
    name: "Brutal.io",
    url: "https://brutal.io",
    description: "Spin your chain and eliminate other players",
    tags: ["io", "multiplayer", "action"],
  },
  {
    id: "evade",
    name: "Evade.io",
    url: "https://evade.io",
    description: "Dodge obstacles and survive the longest",
    tags: ["io", "multiplayer", "dodge", "survival"],
  },
  {
    id: "deeeep",
    name: "Deeeep.io",
    url: "https://deeeep.io",
    description: "Evolve your ocean creature in the deep sea",
    tags: ["io", "multiplayer", "evolution", "ocean"],
  },
  {
    id: "wormax",
    name: "Wormax.io",
    url: "https://wormax.io",
    description: "Grow your worm by eating orbs and defeating enemies",
    tags: ["io", "multiplayer", "snake", "growth"],
  },
  {
    id: "wormate",
    name: "Wormate.io",
    url: "https://wormate.io",
    description: "Colorful snake-style IO game with power-ups",
    tags: ["io", "multiplayer", "snake"],
  },
  {
    id: "tagpro",
    name: "TagPro",
    url: "https://tagpro.gg",
    description: "Capture the flag multiplayer ball game",
    tags: ["io", "multiplayer", "sports", "ctf"],
  },
  {
    id: "bomberfriends",
    name: "Bomber Friends",
    url: "https://bomberfriends.io",
    description: "Classic bomber style multiplayer game",
    tags: ["io", "multiplayer", "action", "bomber"],
  },
  {
    id: "surviv",
    name: "Surviv.io",
    url: "https://surviv.io",
    description: "2D battle royale survival shooter",
    tags: ["io", "multiplayer", "battle royale", "shooter"],
  },
  {
    id: "zombsroyale",
    name: "ZombsRoyale.io",
    url: "https://zombsroyale.io",
    description: "2D battle royale zombie survival",
    tags: ["io", "multiplayer", "battle royale", "zombie"],
  },
  {
    id: "starblast",
    name: "Starblast.io",
    url: "https://starblast.io",
    description: "Multiplayer space shooter with ship upgrades",
    tags: ["io", "multiplayer", "space", "shooter"],
  },
  {
    id: "diep2",
    name: "Diep2.io",
    url: "https://diep2.io",
    description: "Next-gen tank evolution IO game",
    tags: ["io", "multiplayer", "tanks", "shooter"],
  },
  {
    id: "tankroyale",
    name: "Tank Royale",
    url: "https://tankroyale.io",
    description: "Tank battle royale arena",
    tags: ["io", "multiplayer", "tanks", "battle royale"],
  },
  {
    id: "hexar",
    name: "Hexar.io",
    url: "https://hexar.io",
    description: "Capture territory with hexagonal tiles",
    tags: ["io", "multiplayer", "strategy", "territory"],
  },
  {
    id: "squarez",
    name: "Squarez.io",
    url: "https://squarez.io",
    description: "Square-based territory capture game",
    tags: ["io", "multiplayer", "strategy"],
  },
  {
    id: "nationz",
    name: "Nationz.io",
    url: "https://nationz.io",
    description: "Nation-building real-time strategy IO",
    tags: ["io", "multiplayer", "strategy", "rts"],
  },
  {
    id: "crazygamesio",
    name: "CrazyGames",
    url: "https://crazygames.com",
    description: "Hundreds of free browser games",
    tags: ["portal", "collection", "free"],
  },
  {
    id: "slither",
    name: "Slither.io",
    url: "https://slither.io",
    description: "Classic snake-style multiplayer game",
    tags: ["io", "multiplayer", "snake", "classic"],
  },
  {
    id: "agar",
    name: "Agar.io",
    url: "https://agar.io",
    description: "Original cell-eating multiplayer IO game",
    tags: ["io", "multiplayer", "strategy", "classic"],
  },
  {
    id: "paper",
    name: "Paper.io",
    url: "https://paper.io",
    description: "Capture territory by drawing squares",
    tags: ["io", "multiplayer", "territory", "strategy"],
  },
  {
    id: "hole",
    name: "Hole.io",
    url: "https://hole.io",
    description: "Grow your black hole by swallowing the city",
    tags: ["io", "multiplayer", "action", "casual"],
  },
  {
    id: "jellyfish",
    name: "Jellyf.io",
    url: "https://jellyf.io",
    description: "Jellyfish swarm multiplayer game",
    tags: ["io", "multiplayer", "ocean", "casual"],
  },
  {
    id: "curve",
    name: "Curve.io",
    url: "https://curve.io",
    description: "Draw curves and trap opponents",
    tags: ["io", "multiplayer", "strategy", "curve"],
  },
  {
    id: "diep",
    name: "Diep.io",
    url: "https://diep.io",
    description: "Level up your tank and destroy other players",
    tags: ["io", "multiplayer", "tanks", "shooter", "classic"],
  },
  {
    id: "splix",
    name: "Splix.io",
    url: "https://splix.io",
    description: "Capture territory by expanding your zone",
    tags: ["io", "multiplayer", "territory", "strategy"],
  },
  {
    id: "gartic",
    name: "Gartic.io",
    url: "https://gartic.io",
    description: "Draw and guess with friends",
    tags: ["io", "multiplayer", "drawing", "social", "party"],
  },
  {
    id: "skribbl",
    name: "Skribbl.io",
    url: "https://skribbl.io",
    description: "Online multiplayer drawing and guessing game",
    tags: ["io", "multiplayer", "drawing", "party"],
  },
  {
    id: "impostor",
    name: "Impostor.io",
    url: "https://impostor.io",
    description: "Find the impostor in this browser social deduction game",
    tags: ["io", "multiplayer", "social", "deduction"],
  },
  {
    id: "kawo",
    name: "Kawo.io",
    url: "https://kawo.io",
    description: "Browser-based kawo multiplayer game",
    tags: ["io", "multiplayer", "action"],
  },
  {
    id: "poopie",
    name: "Poopie.io",
    url: "https://poopie.io",
    description: "Fly around and avoid obstacles in this casual game",
    tags: ["io", "multiplayer", "casual", "funny"],
  },
  {
    id: "dogefight",
    name: "Dogefight.io",
    url: "https://dogefight.io",
    description: "Aerial dogfight multiplayer game",
    tags: ["io", "multiplayer", "flying", "shooter"],
  },
  {
    id: "airmen",
    name: "Airmen.io",
    url: "https://airmen.io",
    description: "Multiplayer air battle with planes",
    tags: ["io", "multiplayer", "flying", "action"],
  },
  {
    id: "realmz",
    name: "Realmz.io",
    url: "https://realmz.io",
    description: "Realm-building strategy IO game",
    tags: ["io", "multiplayer", "strategy", "rpg"],
  },
  {
    id: "tactics",
    name: "Tactics.io",
    url: "https://tactics.io",
    description: "Turn-based tactics multiplayer game",
    tags: ["io", "multiplayer", "tactics", "strategy"],
  },
  {
    id: "witch",
    name: "Witch.io",
    url: "https://witch.io",
    description: "Witchcraft battle arena IO game",
    tags: ["io", "multiplayer", "magic", "action"],
  },
  {
    id: "warbro",
    name: "Warbro.io",
    url: "https://warbro.io",
    description: "War-themed multiplayer browser game",
    tags: ["io", "multiplayer", "war", "action"],
  },
  {
    id: "spacearena",
    name: "Space Arena",
    url: "https://spacearena.io",
    description: "Space arena shooter with upgrades",
    tags: ["io", "multiplayer", "space", "shooter"],
  },
  {
    id: "nebulis",
    name: "Nebulis.io",
    url: "https://nebulis.io",
    description: "Nebula-based space strategy game",
    tags: ["io", "multiplayer", "space", "strategy"],
  },
  {
    id: "thunderbolt",
    name: "Thunderbolt.io",
    url: "https://thunderbolt.io",
    description: "Lightning-fast multiplayer arena",
    tags: ["io", "multiplayer", "action", "arena"],
  },
  {
    id: "bitarena",
    name: "Bitarena.io",
    url: "https://bitarena.io",
    description: "Pixel battle arena game",
    tags: ["io", "multiplayer", "pixel", "arena"],
  },
  {
    id: "voidwar",
    name: "Voidwar.io",
    url: "https://voidwar.io",
    description: "Void space warfare IO game",
    tags: ["io", "multiplayer", "space", "strategy"],
  },
  {
    id: "brawlio",
    name: "Brawl.io",
    url: "https://brawl.io",
    description: "Fast-paced brawl multiplayer game",
    tags: ["io", "multiplayer", "brawl", "action"],
  },
  {
    id: "crazycattle3d",
    name: "Crazy Cattle 3D",
    url: "https://crazycattle3d.com",
    description: "Wild 3D cattle physics game",
    tags: ["3d", "physics", "funny", "action"],
  },
  {
    id: "snowrider3d",
    name: "Snow Rider 3D",
    url: "https://snowrider3d.com",
    description: "Infinite snowboarding 3D runner game",
    tags: ["3d", "runner", "sports", "endless"],
  },
  {
    id: "stickman",
    name: "Stickman Hook",
    url: "https://stickman-hook.com",
    description: "Swing through levels with a grappling hook",
    tags: ["casual", "platform", "physics"],
  },
  {
    id: "getaway",
    name: "Getaway Shootout",
    url: "https://getaway-shootout.com",
    description: "Race to the getaway vehicle while shooting enemies",
    tags: ["multiplayer", "action", "shooting", "platform"],
  },
  {
    id: "roadfight",
    name: "Roadfight.io",
    url: "https://roadfight.io",
    description: "Road rage vehicular combat game",
    tags: ["io", "action", "cars", "combat"],
  },
  {
    id: "ballpool",
    name: "8 Ball Pool",
    url: "https://8ballpool.io",
    description: "Online 8-ball pool billiards",
    tags: ["sports", "pool", "billiards", "multiplayer"],
  },
  {
    id: "drivemad",
    name: "Drive Mad",
    url: "https://drivemad.com",
    description: "Physics-based driving challenge game",
    tags: ["physics", "driving", "casual", "challenge"],
  },
  {
    id: "rocketbot",
    name: "Rocketbot.io",
    url: "https://rocketbot.io",
    description: "Rocket-powered bot battle arena",
    tags: ["io", "multiplayer", "robots", "action"],
  },
  {
    id: "basketrand",
    name: "Basketball Random",
    url: "https://basket-random.com",
    description: "Wacky random basketball physics game",
    tags: ["sports", "physics", "funny", "2-player"],
  },
  {
    id: "soccerrand",
    name: "Soccer Random",
    url: "https://soccer-random.com",
    description: "Random physics-based soccer game",
    tags: ["sports", "physics", "funny", "2-player"],
  },
  {
    id: "volleyrand",
    name: "Volleyball Random",
    url: "https://volleyball-random.com",
    description: "Wacky volleyball physics game",
    tags: ["sports", "physics", "funny", "2-player"],
  },
  {
    id: "tennisrand",
    name: "Tennis Random",
    url: "https://tennis-random.com",
    description: "Random tennis physics challenge",
    tags: ["sports", "physics", "funny", "2-player"],
  },
  {
    id: "bounceball",
    name: "Bouncing Ball",
    url: "https://bouncingball.io",
    description: "Bounce your ball to the goal",
    tags: ["casual", "puzzle", "bounce"],
  },
  {
    id: "heliattack",
    name: "Heli Attack",
    url: "https://heliattack.io",
    description: "Helicopter attack combat game",
    tags: ["action", "flying", "shooter"],
  },
  {
    id: "fireboywatergirl",
    name: "Fireboy & Watergirl",
    url: "https://fireboy-watergirl.com",
    description: "Classic co-op platform puzzle game",
    tags: ["co-op", "puzzle", "platform", "classic"],
  },
  {
    id: "templerun",
    name: "Temple Run 2",
    url: "https://templerun2.io",
    description: "Endless runner through temple ruins",
    tags: ["runner", "endless", "adventure", "mobile-style"],
  },
  {
    id: "subway",
    name: "Subway Surfers",
    url: "https://subwaysurfers.io",
    description: "Surf the subway tracks in this endless runner",
    tags: ["runner", "endless", "casual"],
  },
  {
    id: "geodash",
    name: "Geometry Dash",
    url: "https://geometrydash.io",
    description: "Rhythm-based obstacle course game",
    tags: ["platform", "music", "rhythm", "challenge"],
  },
  {
    id: "fruitninja",
    name: "Fruit Ninja",
    url: "https://fruitninja.io",
    description: "Slice fruit and avoid bombs",
    tags: ["casual", "arcade", "reflex"],
  },
  {
    id: "angelicks",
    name: "Angelicks.io",
    url: "https://angelicks.io",
    description: "Angel-themed battle arena game",
    tags: ["io", "multiplayer", "fantasy", "action"],
  },
  {
    id: "craftmine",
    name: "Craftmine.io",
    url: "https://craftmine.io",
    description: "Minecraft-inspired crafting IO game",
    tags: ["io", "multiplayer", "crafting", "sandbox"],
  },
  {
    id: "miniroyale",
    name: "Mini Royale",
    url: "https://miniroyale.io",
    description: "Minimal 3D battle royale shooter",
    tags: ["io", "multiplayer", "3d", "battle royale"],
  },
  {
    id: "buildroyale",
    name: "Build Royale",
    url: "https://buildroyale.io",
    description: "Build and battle in this royale",
    tags: ["io", "multiplayer", "building", "battle royale"],
  },
  {
    id: "fallguys",
    name: "Fall Guys IO",
    url: "https://fall-guys.io",
    description: "Fall Guys-style obstacle elimination game",
    tags: ["io", "multiplayer", "platform", "funny"],
  },
  {
    id: "mcclassic",
    name: "Minecraft Classic",
    url: "https://classic.minecraft.net",
    description: "Official Minecraft Classic browser game",
    tags: ["sandbox", "classic", "building", "adventure"],
  },
  {
    id: "hamster",
    name: "Hamster Kombat",
    url: "https://hamster-kombat.io",
    description: "Hamster combat clicker game",
    tags: ["idle", "clicker", "funny", "casual"],
  },
  {
    id: "chickenroad",
    name: "Chicken Road",
    url: "https://chicken-road.io",
    description: "Help the chicken cross the road safely",
    tags: ["casual", "arcade", "reflex", "funny"],
  },
  {
    id: "tanktrouble",
    name: "Tank Trouble",
    url: "https://tanktrouble.com",
    description: "Classic tank maze battle game",
    tags: ["classic", "multiplayer", "tanks", "maze"],
  },
  {
    id: "shootinggames",
    name: "Shooting Games",
    url: "https://shootinggames.io",
    description: "Collection of browser shooting games",
    tags: ["shooter", "collection", "action"],
  },
  {
    id: "evoworld",
    name: "EvoWorld.io",
    url: "https://evoworld.io",
    description: "Evolve from small creatures to apex predators",
    tags: ["io", "multiplayer", "evolution", "survival"],
  },
  {
    id: "yohoho",
    name: "YoHoHo.io",
    url: "https://yohoho.io",
    description: "Pirate battle royale on floating islands",
    tags: ["io", "multiplayer", "pirate", "battle royale"],
  },
  {
    id: "stabfish",
    name: "Stabfish.io",
    url: "https://stabfishandchill.io",
    description: "Underwater knife fight survival",
    tags: ["io", "multiplayer", "underwater", "action"],
  },
  {
    id: "mazmorra",
    name: "Mazmorra.io",
    url: "https://mazmorra.io",
    description: "Dungeon crawl RPG IO game",
    tags: ["io", "multiplayer", "rpg", "dungeon"],
  },
  {
    id: "cowevolution",
    name: "Cow Evolution",
    url: "https://cowevolution.io",
    description: "Merge cows and evolve your herd",
    tags: ["idle", "merge", "casual", "funny"],
  },
  {
    id: "sandboxels",
    name: "Sandboxels",
    url: "https://sandboxels.r74n.com",
    description: "Falling sand simulation and element sandbox",
    tags: ["sandbox", "simulation", "creative", "casual"],
  },
  {
    id: "aquapark",
    name: "Aquapark.io",
    url: "https://aquapark.io",
    description: "Water slide racing multiplayer game",
    tags: ["io", "multiplayer", "casual", "racing"],
  },
  {
    id: "polytrack",
    name: "Polytrack.io",
    url: "https://polytrack.io",
    description: "Minimalist polygon racing game",
    tags: ["io", "racing", "polygon", "casual"],
  },
  {
    id: "motox3m",
    name: "Moto X3M",
    url: "https://moto-x3m.io",
    description: "Extreme motorcycle stunt racing",
    tags: ["racing", "stunts", "physics", "challenge"],
  },
  {
    id: "hillclimb",
    name: "Hill Climb Racing",
    url: "https://hillclimbracing.io",
    description: "Hill climb vehicle physics game",
    tags: ["racing", "physics", "casual", "challenge"],
  },
  {
    id: "jetrush",
    name: "Jet Rush",
    url: "https://jetrush.io",
    description: "Jet-powered speed racing game",
    tags: ["io", "racing", "jets", "speed"],
  },
  {
    id: "crossyroad",
    name: "Crossy Road",
    url: "https://crossyroad.io",
    description: "Cross the road hopping game",
    tags: ["casual", "arcade", "endless", "funny"],
  },
  {
    id: "shootyskies",
    name: "Shooty Skies",
    url: "https://shootyskies.io",
    description: "Aerial dogfight shooter game",
    tags: ["action", "flying", "shooter", "arcade"],
  },
  {
    id: "cactus",
    name: "Cactus.io",
    url: "https://cactus.io",
    description: "Dodge obstacles as a cactus",
    tags: ["casual", "arcade", "dodge", "funny"],
  },
  {
    id: "wordhunt",
    name: "Word Hunt",
    url: "https://wordhunt.io",
    description: "Multiplayer word-finding game",
    tags: ["io", "multiplayer", "word", "puzzle"],
  },
  {
    id: "typeracer",
    name: "TypeRacer",
    url: "https://play.typeracer.com",
    description: "Race by typing text quickly and accurately",
    tags: ["typing", "racing", "multiplayer", "educational"],
  },
  {
    id: "monkeytype",
    name: "MonkeyType",
    url: "https://monkeytype.com",
    description: "Minimalist typing speed test",
    tags: ["typing", "speed", "educational", "casual"],
  },
  {
    id: "ninja",
    name: "Ninja.io",
    url: "https://ninja.io",
    description: "Fast ninja battle arena IO game",
    tags: ["io", "multiplayer", "ninja", "action"],
  },
  {
    id: "gridland",
    name: "Gridland.io",
    url: "https://gridland.io",
    description: "Grid-based resource management game",
    tags: ["io", "strategy", "grid", "casual"],
  },
  {
    id: "hexgl",
    name: "HexGL",
    url: "https://hexgl.bkcore.com",
    description: "Futuristic WebGL racing game",
    tags: ["racing", "3d", "webgl", "fast"],
  },
  {
    id: "bossfight",
    name: "Boss Fight",
    url: "https://bossfight.io",
    description: "Team up to defeat epic bosses",
    tags: ["io", "multiplayer", "rpg", "boss"],
  },
  {
    id: "hackerbattle",
    name: "Hacker Battle",
    url: "https://hackerbattle.net",
    description: "Hacker-themed browser game",
    tags: ["hacker", "casual", "terminal", "strategy"],
  },
  {
    id: "chess",
    name: "Chess.io",
    url: "https://chess.io",
    description: "Multiplayer online chess",
    tags: ["chess", "strategy", "classic", "multiplayer"],
  },
  {
    id: "checkers",
    name: "Checkers.io",
    url: "https://checkers.io",
    description: "Classic checkers online",
    tags: ["classic", "strategy", "board", "multiplayer"],
  },
  {
    id: "friendlyfire",
    name: "Friendly Fire",
    url: "https://friendlyfire.io",
    description: "Team-based friendly fire action game",
    tags: ["io", "multiplayer", "action", "team"],
  },
  {
    id: "pixelwarfare",
    name: "Pixel Warfare",
    url: "https://pixelwarfare.io",
    description: "Pixel art warfare multiplayer",
    tags: ["io", "multiplayer", "pixel", "shooter"],
  },
];

const ARCADE_HEADER = `
 ██████╗  █████╗ ███╗   ███╗███████╗███████╗
██╔════╝ ██╔══██╗████╗ ████║██╔════╝██╔════╝
██║  ███╗███████║██╔████╔██║█████╗  ███████╗
██║   ██║██╔══██║██║╚██╔╝██║██╔══╝  ╚════██║
╚██████╔╝██║  ██║██║ ╚═╝ ██║███████╗███████║
 ╚═════╝ ╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚══════╝
              A R C A D E
`.trim();

function GameCard({ game }: { game: GameEntry }) {
  return (
    <div
      className="border border-border bg-card hover:bg-secondary transition-colors duration-200 p-3 flex flex-col gap-2 group"
      data-ocid={`game-card-${game.id}`}
    >
      <div className="font-mono text-sm text-foreground terminal-glow font-bold truncate group-hover:text-primary transition-colors duration-200">
        {game.name}
      </div>
      <p className="font-mono text-xs text-foreground/60 leading-relaxed line-clamp-2 min-h-[2.5rem]">
        {game.description}
      </p>
      {game.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {game.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-1 py-0.5 border border-border text-foreground/40 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <Link
        to={`/games/${game.id}` as never}
        className="mt-auto font-mono text-xs border border-foreground/40 text-foreground/70 hover:bg-foreground hover:text-background transition-colors duration-200 px-2 py-1 text-center uppercase tracking-widest"
        data-ocid={`game-play-${game.id}`}
      >
        [PLAY]
      </Link>
    </div>
  );
}

function EmptyGamesState({ searchTerm }: { searchTerm: string }) {
  return (
    <div
      className="border border-border bg-card p-8 text-center space-y-3"
      data-ocid="games-empty-state"
    >
      <div className="font-mono text-foreground/40 text-sm tracking-widest">
        {"// NO_RESULTS_FOUND"}
      </div>
      {searchTerm ? (
        <TerminalLine className="justify-center">
          No games matching &quot;{searchTerm}&quot;. Try a different query.
        </TerminalLine>
      ) : (
        <TerminalLine className="justify-center">
          Game library loading... check back soon.
        </TerminalLine>
      )}
    </div>
  );
}

export function GamesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGames = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    if (!q) return GAME_LIST;
    return GAME_LIST.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [searchTerm]);

  return (
    <div className="font-mono text-foreground p-4 md:p-6 space-y-4">
      {/* ASCII Header */}
      <div className="border border-border p-4 bg-card overflow-x-auto">
        <pre className="font-mono text-foreground terminal-glow text-xs leading-tight select-none">
          {ARCADE_HEADER}
        </pre>
      </div>

      <SectionDivider label="GAME_LIBRARY.DB" />

      {/* Stats */}
      <div className="space-y-1 pl-2">
        <TerminalLine>
          LOADED:{" "}
          <span className="text-foreground terminal-glow font-bold">
            {GAME_LIST.length}
          </span>{" "}
          GAMES
        </TerminalLine>
        {filteredGames.length !== GAME_LIST.length && (
          <TerminalLine className="text-foreground/60">
            FILTERED: {filteredGames.length} results for &quot;{searchTerm}
            &quot;
          </TerminalLine>
        )}
      </div>

      {/* Search input */}
      <div
        className="border border-border bg-card flex items-center px-3 py-2 gap-2"
        data-ocid="games-search"
      >
        <span className="text-foreground/50 text-sm uppercase tracking-widest shrink-0">
          SEARCH:
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="type game name or tag..."
          className="flex-1 bg-transparent font-mono text-sm text-foreground placeholder:text-foreground/30 outline-none border-none"
          aria-label="Search games"
          data-ocid="games-search-input"
          autoComplete="off"
          spellCheck={false}
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="text-foreground/40 hover:text-foreground text-xs uppercase tracking-widest transition-colors duration-200"
            aria-label="Clear search"
            data-ocid="games-search-clear"
          >
            [CLR]
          </button>
        )}
        <span
          className="inline-block w-2 h-4 bg-foreground cursor-blink shrink-0"
          aria-hidden="true"
        />
      </div>

      {/* Games grid */}
      {filteredGames.length === 0 ? (
        <EmptyGamesState searchTerm={searchTerm} />
      ) : (
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          data-ocid="games-grid"
        >
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}

      <SectionDivider />

      <div className="text-xs text-foreground/30 pl-2 tracking-wide">
        {"// More games added regularly. Check back for updates."}
      </div>
    </div>
  );
}
