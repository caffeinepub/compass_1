import { SectionDivider, TerminalLine } from "../components/TerminalPrompt";

const SNOWRIDER_ASCII = `
 ____  _   _  _____  __    __  ____  ___  ___  _____  ____ 
/ ___|| \\ | |/ _ \\ \\/ /   /__\\|_ _||   \\| __|| _ \\ \\/ /  _\\
\\___ \\|  \\| | | | >  <   / \\  || |  | |) || _||   / \\  /  _|
|____/|_|\\__|\\___|/_/\\_\\ /_/\\_\\|___||___/|___||_|\\_\\ /_/ |___|
`.trim();

export default function SnowRiderPage() {
  return (
    <div className="max-w-5xl" data-ocid="snowrider-page">
      <div className="border border-border bg-card p-4 mb-6 overflow-x-auto">
        <pre className="font-mono text-xs terminal-glow text-foreground leading-tight whitespace-pre">
          {SNOWRIDER_ASCII}
        </pre>
      </div>

      <SectionDivider label="LOADING_GAME.EXE" />

      <div className="space-y-1 mb-4">
        <TerminalLine className="text-foreground">
          initializing snowrider3d engine...
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          loading terrain generator: OK
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          loading physics engine: OK
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          establishing connection to snowrider3d.com...
        </TerminalLine>
      </div>

      <div
        className="border border-foreground/50 bg-background"
        style={{ aspectRatio: "16/9" }}
        data-ocid="game-iframe-container"
      >
        <iframe
          src="https://snowrider3d.com"
          title="SnowRider 3D"
          className="w-full h-full"
          allow="fullscreen; accelerometer; gyroscope"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>

      <SectionDivider />
      <div className="font-mono text-xs text-foreground/50 tracking-widest mt-2">
        {
          "IF GAME FAILS TO LOAD: visit snowrider3d.com directly // CONTROLS: ARROW KEYS"
        }
      </div>
    </div>
  );
}
