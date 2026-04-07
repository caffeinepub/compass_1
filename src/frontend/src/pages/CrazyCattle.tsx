import { SectionDivider, TerminalLine } from "../components/TerminalPrompt";

const CRAZYCATTLE_ASCII = `
  ____ ____  ___  ____ _  _  ___  _  _____  _     ___ 
 / ___| __ )|   \\ _  /| \\/ |/ __|| |/ / __|| |   |___|
| |   |  _ \\ |) / /  | |  || (__ |   <\\__ \\| |__  ___ 
|___|\\|____/|___/___/ |_||_|\\___||_|\\_\\___/|____|/   \\
`.trim();

export default function CrazyCattlePage() {
  return (
    <div className="max-w-5xl" data-ocid="crazycattle-page">
      <div className="border border-border bg-card p-4 mb-6 overflow-x-auto">
        <pre className="font-mono text-xs terminal-glow text-foreground leading-tight whitespace-pre">
          {CRAZYCATTLE_ASCII}
        </pre>
      </div>

      <SectionDivider label="LOADING_GAME.EXE" />

      <div className="space-y-1 mb-4">
        <TerminalLine className="text-foreground">
          initializing crazycattle3d engine...
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          loading cattle physics: OK
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          spawning cattle entities: OK
        </TerminalLine>
        <TerminalLine className="text-foreground/70">
          establishing connection to crazycattle3d.com...
        </TerminalLine>
      </div>

      <div
        className="border border-foreground/50 bg-background"
        style={{ aspectRatio: "16/9" }}
        data-ocid="game-iframe-container"
      >
        <iframe
          src="https://crazycattle3d.com"
          title="Crazy Cattle 3D"
          className="w-full h-full"
          allow="fullscreen; accelerometer; gyroscope"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>

      <SectionDivider />
      <div className="font-mono text-xs text-foreground/50 tracking-widest mt-2">
        {
          "IF GAME FAILS TO LOAD: visit crazycattle3d.com directly // CONTROLS: WASD + MOUSE"
        }
      </div>
    </div>
  );
}
