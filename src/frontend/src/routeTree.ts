import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import CrazyCattlePage from "./pages/CrazyCattle";
import { GamesPage } from "./pages/Games";
import HomePage from "./pages/Home";
import ProjectsPage from "./pages/Projects";
import SnowRiderPage from "./pages/SnowRider";

import { Vs1Page } from "./pages/games/1v1";
import { Vs2Page } from "./pages/games/2v2";
import { BomberfriendsPage } from "./pages/games/bomberfriends";
import { BrutalPage } from "./pages/games/brutal";
import { CrazyGamesIoPage } from "./pages/games/crazygamesio";
import { DeeeepPage } from "./pages/games/deeeep";
import { Diep2Page } from "./pages/games/diep2";
import { EvadePage } from "./pages/games/evade";
import { HexarPage } from "./pages/games/hexar";
import { KourPage } from "./pages/games/kour";
import { KrunkerPage } from "./pages/games/krunker";
import { MoomooPage } from "./pages/games/moomoo";
import { NationzPage } from "./pages/games/nationz";
// Batch 1 game pages
import { PoxelPage } from "./pages/games/poxel";
import { ShellshockersPage } from "./pages/games/shellshockers";
import { SquarezPage } from "./pages/games/squarez";
import { StarblastPage } from "./pages/games/starblast";
import { SurvivoPage } from "./pages/games/surviv";
import { TagproPage } from "./pages/games/tagpro";
import { TankroyalePage } from "./pages/games/tankroyale";
import { VeckPage } from "./pages/games/veck";
import { WormmatePage } from "./pages/games/wormate";
import { WormaxPage } from "./pages/games/wormax";
import { ZombsPage } from "./pages/games/zombs";
import { ZombsRoyalePage } from "./pages/games/zombsroyale";

import { AgarPage } from "./pages/games/agar";
import { AirmenPage } from "./pages/games/airmen";
import { BitarenaPage } from "./pages/games/bitarena";
import { BrawlioPage } from "./pages/games/brawlio";
import { CurveioPage } from "./pages/games/curve";
import { DiepPage } from "./pages/games/diep";
import { DogefightPage } from "./pages/games/dogefight";
import { GarticioPage } from "./pages/games/gartic";
import { HolePage } from "./pages/games/hole";
import { AmongusNahPage } from "./pages/games/impostor";
import { JellyfishPage } from "./pages/games/jellyfish";
import { KawoPage } from "./pages/games/kawo";
import { NebulisPage } from "./pages/games/nebulis";
import { PaperPage } from "./pages/games/paper";
import { PoopioPage } from "./pages/games/poopie";
import { RealmzPage } from "./pages/games/realmz";
import { SkribblPage } from "./pages/games/skribbl";
// Batch 2 game pages
import { SlitherPage } from "./pages/games/slither";
import { SpacearenaPage } from "./pages/games/spacearena";
import { Splix2Page } from "./pages/games/splix";
import { TacticsCorePage } from "./pages/games/tactics";
import { ThunderboltPage } from "./pages/games/thunderbolt";
import { VoidwarPage } from "./pages/games/voidwar";
import { WarbroPage } from "./pages/games/warbro";
import { WitchioPage } from "./pages/games/witch";

import { AngelicksPage } from "./pages/games/angelicks";
import { BallPoolPage } from "./pages/games/ballpool";
import { BasketRandPage } from "./pages/games/basketrand";
import { BouncingBallPage } from "./pages/games/bounceball";
import { BuildRoyalePage } from "./pages/games/buildroyale";
import { CraftmineioPage } from "./pages/games/craftmine";
// Batch 3 game pages
import { CrazyCattle3Page } from "./pages/games/crazycattle3d";
import { DriveMadPage } from "./pages/games/drivemad";
import { FallGuysioPage } from "./pages/games/fallguys";
import { FireboyWatergirlPage } from "./pages/games/fireboywatergirl";
import { FruitNinjaPage } from "./pages/games/fruitninja";
import { GeometryDashPage } from "./pages/games/geodash";
import { GetawayShootoutPage } from "./pages/games/getaway";
import { HeliAttackPage } from "./pages/games/heliattack";
import { MinecraftClassicPage } from "./pages/games/mcclassic";
import { MiniRoyalePage } from "./pages/games/miniroyale";
import { RoadfightPage } from "./pages/games/roadfight";
import { RocketbotPage } from "./pages/games/rocketbot";
import { SnowRider3dPage } from "./pages/games/snowrider3d";
import { SoccerRandomPage } from "./pages/games/soccerrand";
import { StickmanHookPage } from "./pages/games/stickman";
import { SubwaySurfersPage } from "./pages/games/subway";
import { TempleRunPage } from "./pages/games/templerun";
import { TennisRandomPage } from "./pages/games/tennisrand";
import { VolleyRandomPage } from "./pages/games/volleyrand";

import { AquaparkPage } from "./pages/games/aquapark";
import { BossFightPage } from "./pages/games/bossfight";
import { CactusPage } from "./pages/games/cactus";
import { CheckersioPage } from "./pages/games/checkers";
import { ChessioPage } from "./pages/games/chess";
import { ChickenRoadPage } from "./pages/games/chickenroad";
import { CowEvolutionPage } from "./pages/games/cowevolution";
import { CrossyRoadPage } from "./pages/games/crossyroad";
import { EvoWorldPage } from "./pages/games/evoworld";
import { FriendlyFirePage } from "./pages/games/friendlyfire";
import { GridlandPage } from "./pages/games/gridland";
import { HackerbattlePage } from "./pages/games/hackerbattle";
// Batch 4 game pages
import { HamsterKombatPage } from "./pages/games/hamster";
import { HexglPage } from "./pages/games/hexgl";
import { HillClimbPage } from "./pages/games/hillclimb";
import { JetRushPage } from "./pages/games/jetrush";
import { MazmorrPage } from "./pages/games/mazmorra";
import { MonkeyTypePage } from "./pages/games/monkeytype";
import { MotoX3mPage } from "./pages/games/motox3m";
import { NinjaioPage } from "./pages/games/ninja";
import { PixelWarfarePage } from "./pages/games/pixelwarfare";
import { PolytrackPage } from "./pages/games/polytrack";
import { SandboxelsPage } from "./pages/games/sandboxels";
import { ShootingGamesPage } from "./pages/games/shootinggames";
import { ShootySkiesPage } from "./pages/games/shootyskies";
import { StabfishPage } from "./pages/games/stabfish";
import { TankTroublePage } from "./pages/games/tanktrouble";
import { TypeRacerPage } from "./pages/games/typeracer";
import { WordHuntPage } from "./pages/games/wordhunt";
import { YohohoPage } from "./pages/games/yohoho";

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  component: ProjectsPage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const snowRiderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/snowrider",
  component: SnowRiderPage,
});
const crazyCattleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/crazycattle",
  component: CrazyCattlePage,
});
const gamesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games",
  component: GamesPage,
});

// Batch 1 routes
const poxelRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/poxel",
  component: PoxelPage,
});
const veckRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/veck",
  component: VeckPage,
});
const kourRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/kour",
  component: KourPage,
});
const vs2Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/2v2",
  component: Vs2Page,
});
const vs1Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/1v1",
  component: Vs1Page,
});
const krunkerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/krunker",
  component: KrunkerPage,
});
const shellshockersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/shellshockers",
  component: ShellshockersPage,
});
const zombsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/zombs",
  component: ZombsPage,
});
const moomooRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/moomoo",
  component: MoomooPage,
});
const brutalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/brutal",
  component: BrutalPage,
});
const evadeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/evade",
  component: EvadePage,
});
const deeeepRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/deeeep",
  component: DeeeepPage,
});
const wormaxRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/wormax",
  component: WormaxPage,
});
const wormateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/wormate",
  component: WormmatePage,
});
const tagproRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/tagpro",
  component: TagproPage,
});
const bomberfriendsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/bomberfriends",
  component: BomberfriendsPage,
});
const survivRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/surviv",
  component: SurvivoPage,
});
const zombsroyaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/zombsroyale",
  component: ZombsRoyalePage,
});
const starblastRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/starblast",
  component: StarblastPage,
});
const diep2Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/diep2",
  component: Diep2Page,
});
const tankroyaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/tankroyale",
  component: TankroyalePage,
});
const hexarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/hexar",
  component: HexarPage,
});
const squarezRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/squarez",
  component: SquarezPage,
});
const nationzRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/nationz",
  component: NationzPage,
});
const crazygamesioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/crazygamesio",
  component: CrazyGamesIoPage,
});

// Batch 2 routes
const slitherRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/slither",
  component: SlitherPage,
});
const agarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/agar",
  component: AgarPage,
});
const paperRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/paper",
  component: PaperPage,
});
const holeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/hole",
  component: HolePage,
});
const jellyfishRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/jellyfish",
  component: JellyfishPage,
});
const curveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/curve",
  component: CurveioPage,
});
const diepRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/diep",
  component: DiepPage,
});
const splixRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/splix",
  component: Splix2Page,
});
const garticRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/gartic",
  component: GarticioPage,
});
const skribblRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/skribbl",
  component: SkribblPage,
});
const impostorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/impostor",
  component: AmongusNahPage,
});
const kawoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/kawo",
  component: KawoPage,
});
const poopieRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/poopie",
  component: PoopioPage,
});
const dogefightRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/dogefight",
  component: DogefightPage,
});
const airmenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/airmen",
  component: AirmenPage,
});
const realmzRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/realmz",
  component: RealmzPage,
});
const tacticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/tactics",
  component: TacticsCorePage,
});
const witchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/witch",
  component: WitchioPage,
});
const warbroRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/warbro",
  component: WarbroPage,
});
const spacearenaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/spacearena",
  component: SpacearenaPage,
});
const nebulisRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/nebulis",
  component: NebulisPage,
});
const thunderboltRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/thunderbolt",
  component: ThunderboltPage,
});
const bitarenaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/bitarena",
  component: BitarenaPage,
});
const voidwarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/voidwar",
  component: VoidwarPage,
});
const brawlioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/brawlio",
  component: BrawlioPage,
});

// Batch 3 routes
const crazycattle3dRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/crazycattle3d",
  component: CrazyCattle3Page,
});
const snowrider3dRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/snowrider3d",
  component: SnowRider3dPage,
});
const stickmanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/stickman",
  component: StickmanHookPage,
});
const getawayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/getaway",
  component: GetawayShootoutPage,
});
const roadfightRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/roadfight",
  component: RoadfightPage,
});
const ballpoolRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/ballpool",
  component: BallPoolPage,
});
const drivemadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/drivemad",
  component: DriveMadPage,
});
const rocketbotRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/rocketbot",
  component: RocketbotPage,
});
const basketrandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/basketrand",
  component: BasketRandPage,
});
const soccerrandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/soccerrand",
  component: SoccerRandomPage,
});
const volleyrandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/volleyrand",
  component: VolleyRandomPage,
});
const tennisrandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/tennisrand",
  component: TennisRandomPage,
});
const bounceballRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/bounceball",
  component: BouncingBallPage,
});
const heliattackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/heliattack",
  component: HeliAttackPage,
});
const fireboywatergirlRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/fireboywatergirl",
  component: FireboyWatergirlPage,
});
const templerunRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/templerun",
  component: TempleRunPage,
});
const subwayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/subway",
  component: SubwaySurfersPage,
});
const geodashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/geodash",
  component: GeometryDashPage,
});
const fruitninjaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/fruitninja",
  component: FruitNinjaPage,
});
const angelicksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/angelicks",
  component: AngelicksPage,
});
const craftmineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/craftmine",
  component: CraftmineioPage,
});
const miniroyaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/miniroyale",
  component: MiniRoyalePage,
});
const buildroyaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/buildroyale",
  component: BuildRoyalePage,
});
const fallguysRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/fallguys",
  component: FallGuysioPage,
});
const mcclassicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/mcclassic",
  component: MinecraftClassicPage,
});

// Batch 4 routes
const hamsterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/hamster",
  component: HamsterKombatPage,
});
const chickenroadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/chickenroad",
  component: ChickenRoadPage,
});
const tanktroublRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/tanktrouble",
  component: TankTroublePage,
});
const shootinggamesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/shootinggames",
  component: ShootingGamesPage,
});
const evoworldRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/evoworld",
  component: EvoWorldPage,
});
const yohohoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/yohoho",
  component: YohohoPage,
});
const stabfishRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/stabfish",
  component: StabfishPage,
});
const mazmorraRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/mazmorra",
  component: MazmorrPage,
});
const cowevolutionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/cowevolution",
  component: CowEvolutionPage,
});
const sandboxelsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/sandboxels",
  component: SandboxelsPage,
});
const aquaparkRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/aquapark",
  component: AquaparkPage,
});
const polytrackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/polytrack",
  component: PolytrackPage,
});
const motox3mRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/motox3m",
  component: MotoX3mPage,
});
const hillclimbRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/hillclimb",
  component: HillClimbPage,
});
const jetrushRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/jetrush",
  component: JetRushPage,
});
const crossyroadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/crossyroad",
  component: CrossyRoadPage,
});
const shootyskiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/shootyskies",
  component: ShootySkiesPage,
});
const cactusRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/cactus",
  component: CactusPage,
});
const wordhuntRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/wordhunt",
  component: WordHuntPage,
});
const typeracerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/typeracer",
  component: TypeRacerPage,
});
const monkeytypeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/monkeytype",
  component: MonkeyTypePage,
});
const ninjaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/ninja",
  component: NinjaioPage,
});
const gridlandRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/gridland",
  component: GridlandPage,
});
const hexglRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/hexgl",
  component: HexglPage,
});
const bossfightRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/bossfight",
  component: BossFightPage,
});
const hackerbattleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/hackerbattle",
  component: HackerbattlePage,
});
const chessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/chess",
  component: ChessioPage,
});
const checkersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/checkers",
  component: CheckersioPage,
});
const friendlyfireRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/friendlyfire",
  component: FriendlyFirePage,
});
const pixelwarfareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/pixelwarfare",
  component: PixelWarfarePage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  projectsRoute,
  aboutRoute,
  contactRoute,
  snowRiderRoute,
  crazyCattleRoute,
  gamesRoute,
  // Batch 1
  poxelRoute,
  veckRoute,
  kourRoute,
  vs2Route,
  vs1Route,
  krunkerRoute,
  shellshockersRoute,
  zombsRoute,
  moomooRoute,
  brutalRoute,
  evadeRoute,
  deeeepRoute,
  wormaxRoute,
  wormateRoute,
  tagproRoute,
  bomberfriendsRoute,
  survivRoute,
  zombsroyaleRoute,
  starblastRoute,
  diep2Route,
  tankroyaleRoute,
  hexarRoute,
  squarezRoute,
  nationzRoute,
  crazygamesioRoute,
  // Batch 2
  slitherRoute,
  agarRoute,
  paperRoute,
  holeRoute,
  jellyfishRoute,
  curveRoute,
  diepRoute,
  splixRoute,
  garticRoute,
  skribblRoute,
  impostorRoute,
  kawoRoute,
  poopieRoute,
  dogefightRoute,
  airmenRoute,
  realmzRoute,
  tacticsRoute,
  witchRoute,
  warbroRoute,
  spacearenaRoute,
  nebulisRoute,
  thunderboltRoute,
  bitarenaRoute,
  voidwarRoute,
  brawlioRoute,
  // Batch 3
  crazycattle3dRoute,
  snowrider3dRoute,
  stickmanRoute,
  getawayRoute,
  roadfightRoute,
  ballpoolRoute,
  drivemadRoute,
  rocketbotRoute,
  basketrandRoute,
  soccerrandRoute,
  volleyrandRoute,
  tennisrandRoute,
  bounceballRoute,
  heliattackRoute,
  fireboywatergirlRoute,
  templerunRoute,
  subwayRoute,
  geodashRoute,
  fruitninjaRoute,
  angelicksRoute,
  craftmineRoute,
  miniroyaleRoute,
  buildroyaleRoute,
  fallguysRoute,
  mcclassicRoute,
  // Batch 4
  hamsterRoute,
  chickenroadRoute,
  tanktroublRoute,
  shootinggamesRoute,
  evoworldRoute,
  yohohoRoute,
  stabfishRoute,
  mazmorraRoute,
  cowevolutionRoute,
  sandboxelsRoute,
  aquaparkRoute,
  polytrackRoute,
  motox3mRoute,
  hillclimbRoute,
  jetrushRoute,
  crossyroadRoute,
  shootyskiesRoute,
  cactusRoute,
  wordhuntRoute,
  typeracerRoute,
  monkeytypeRoute,
  ninjaRoute,
  gridlandRoute,
  hexglRoute,
  bossfightRoute,
  hackerbattleRoute,
  chessRoute,
  checkersRoute,
  friendlyfireRoute,
  pixelwarfareRoute,
]);

// Needed by App.tsx for createRouter — re-export type
export { createRouter };
