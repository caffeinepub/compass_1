import { Link } from "@tanstack/react-router";
import { HARSHULMOON_ASCII } from "../components/AsciiArt";
import {
  SectionDivider,
  TerminalLine,
  TerminalPrompt,
} from "../components/TerminalPrompt";

const NAV_ITEMS = [
  {
    num: "1",
    label: "PROJECTS",
    sub: "RECENT WORK & CASE STUDIES",
    to: "/projects",
  },
  {
    num: "2",
    label: "PROFILE",
    sub: "SKILLS, EXPERIENCE, & BACKGROUND",
    to: "/about",
  },
  {
    num: "3",
    label: "CONTACT",
    sub: "CONNECT FOR COLLABORATION",
    to: "/contact",
  },
  { num: "4", label: "SNOW RIDER", sub: "3D BROWSER GAME", to: "/snowrider" },
  { num: "5", label: "CRAZY CATTLE", sub: "BROWSER GAME", to: "/crazycattle" },
  {
    num: "6",
    label: "GAMES",
    sub: "105+ FREE BROWSER GAMES ARCADE",
    to: "/games",
  },
];

const COMPASS_NAV_ASCII = `
####### 
#     # ######  #    #  ####   ##   ######  ##    # ######  #### 
#     # #       #    # #    # #  #  #      #  #   # #      #    #
#     # #####   ###### #      #  #  #####  #  #  ## #####  #     
#     # #       #    # #  ### ####  #      ######  # #      #  ###
#     # #       #    # #    # #  #  #      #   #   # #      #    #
####### ######  #    #  ####  #  #  ###### #    ####  ######  #### 
`.trim();

export default function HomePage() {
  return (
    <div className="max-w-5xl" data-ocid="home-page">
      {/* ASCII Hero Block */}
      <div className="border border-border bg-card mb-6 p-4 md:p-6">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Compass ASCII art - left column */}
          <div
            className="font-mono text-foreground/80 text-xs leading-tight terminal-glow hidden md:block"
            aria-label="Compass ASCII art"
          >
            <pre className="whitespace-pre overflow-x-auto">{`
         N
        _/\\ -__          |
     .-/-  -\\._|-.
    //         \\-__\\
   /|    \\./\\  /____|__\\
  / |   -   \\  /----/  \\
 \\  |  / \\ \\| /  --     \\
  \\ | /   \\//\\__   \\|\\  \\
   \\|/     \\   \\___|_\\|_  |
W ==--------|/    /\\  \\| \\ 
             \\  / \\.\\  /|\\ \\
              \\/ /   \\//  \\ |
               \\/      \\   \\|
        -.  -.\\_________// _ =-.
              -'   ,  -_-`}</pre>
            <div className="mt-2 text-center text-xs tracking-widest text-foreground/50">
              {"V     = = =     /"}
            </div>
          </div>

          {/* Text - right column */}
          <div>
            <pre className="font-mono text-xs terminal-glow text-foreground leading-relaxed overflow-x-auto whitespace-pre">
              {COMPASS_NAV_ASCII}
            </pre>
            <div className="mt-3 space-y-1 font-mono text-sm">
              <p className="text-foreground/80 tracking-wide">
                NAVIGATING THE DIGITAL FRONTIER.
              </p>
              <p className="text-foreground/80 tracking-wide">
                DEVELOPER. DESIGNER. CREATIVE TECHNOLOGIST.
              </p>
            </div>
            <div className="mt-3 font-mono text-xs text-foreground/60 space-y-1">
              <p>CURRENT_LOCATION: [HOME_HUB]</p>
              <p>
                AVAILABLE_COMMANDS: [VIEW_PROJECTS], [ABOUT_ME], [CONTACT_INFO]
              </p>
            </div>
            <div className="border-t border-border mt-3 pt-3">
              <TerminalPrompt />
            </div>
          </div>
        </div>
      </div>

      {/* harshulmoon ASCII name */}
      <div className="border border-border bg-card mb-6 p-4 overflow-x-auto">
        <pre className="font-mono text-xs terminal-glow text-foreground leading-tight whitespace-pre">
          {HARSHULMOON_ASCII}
        </pre>
      </div>

      {/* Welcome prompt */}
      <SectionDivider label="SYSTEM BOOT" />
      <div className="space-y-1 mb-6">
        <TerminalLine className="text-foreground">
          welcome to harshulmoon.github.io
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          initializing user portfolio system...
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          loading modules: [projects] [about] [contact]
        </TerminalLine>
        <TerminalLine className="text-foreground/50">
          status: all systems nominal
        </TerminalLine>
      </div>

      {/* Choose destination */}
      <SectionDivider />
      <p className="font-mono text-sm text-foreground tracking-widest mb-4">
        {">> CHOOSE_DESTINATION_SECTION:"}
      </p>

      <div className="space-y-2 mb-6" data-ocid="nav-menu">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            data-ocid={`nav-item-${item.num}`}
            className="flex items-start gap-3 font-mono text-sm text-foreground hover:bg-foreground hover:text-background px-2 py-1 transition-smooth group"
          >
            <span className="text-foreground/60 group-hover:text-background">
              [{item.num}]
            </span>
            <span>
              <span className="font-bold tracking-widest">{item.label}</span>
              <span className="text-foreground/60 group-hover:text-background/80 ml-2">
                : {item.sub}
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div className="font-mono text-xs text-foreground/50 tracking-widest">
        USE NUMERIC KEYS OR TYPE COMMANDS.
      </div>
      <SectionDivider />
    </div>
  );
}
