import { SectionDivider, TerminalLine } from "@/components/TerminalPrompt";

export interface GamePageProps {
  title: string;
  url: string;
  description: string;
  controls?: string;
  tags?: string[];
}

export function GamePage({
  title,
  url,
  description,
  controls,
  tags = [],
}: GamePageProps) {
  const titleUpper = title.toUpperCase();
  const borderLen = Math.max(titleUpper.length + 4, 40);
  const topBorder = `┌${"─".repeat(borderLen)}┐`;
  const bottomBorder = `└${"─".repeat(borderLen)}┘`;
  const padding = Math.floor((borderLen - titleUpper.length) / 2);
  const leftPad = " ".repeat(padding);
  const rightPad = " ".repeat(borderLen - titleUpper.length - padding);
  const middleLine = `│${leftPad}${titleUpper}${rightPad}│`;

  return (
    <div className="font-mono text-foreground p-4 md:p-6 space-y-4">
      {/* ASCII Header */}
      <div className="border border-border p-4 bg-card">
        <pre className="font-mono text-foreground terminal-glow text-sm leading-tight select-none">
          {topBorder}
          {"\n"}
          {middleLine}
          {"\n"}
          {bottomBorder}
        </pre>
      </div>

      <SectionDivider label="LOADING_GAME.EXE" />

      {/* Loading sequence */}
      <div className="space-y-1 pl-2">
        <TerminalLine>Initializing game session...</TerminalLine>
        <TerminalLine className="text-foreground/70">
          Establishing connection to {url.replace(/https?:\/\//, "")}...
        </TerminalLine>
        <TerminalLine className="text-foreground terminal-glow">
          Game ready. Press fullscreen for best experience.
        </TerminalLine>
      </div>

      {/* Iframe container */}
      <div
        className="relative w-full border-2 border-border bg-black"
        style={{ aspectRatio: "16/9" }}
        data-ocid="game-iframe-container"
      >
        <iframe
          src={url}
          title={title}
          className="w-full h-full"
          allow="fullscreen; accelerometer; gyroscope; autoplay"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-pointer-lock"
        />
        {/* Scanline overlay */}
        <div
          className="absolute inset-0 scanlines pointer-events-none opacity-20"
          aria-hidden="true"
        />
      </div>

      <SectionDivider />

      {/* Fallback / info section */}
      <div className="border border-border p-4 bg-card space-y-3">
        <div className="text-xs text-foreground/50 tracking-widest uppercase">
          {"// GAME INFO"}
        </div>
        <p className="text-sm text-foreground/80 leading-relaxed">
          {description}
        </p>

        {controls && (
          <div className="mt-2 space-y-1">
            <div className="text-xs text-foreground/50 tracking-widest uppercase">
              {"// CONTROLS"}
            </div>
            <p className="text-sm text-foreground/70">{controls}</p>
          </div>
        )}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 border border-border text-foreground/60 uppercase tracking-wider"
              >
                [{tag}]
              </span>
            ))}
          </div>
        )}

        <div className="text-xs text-foreground/40 mt-2">
          {"// If the game does not load, try opening in a new tab: "}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:terminal-glow transition-colors duration-200"
            data-ocid="game-external-link"
          >
            {url}
          </a>
        </div>
      </div>
    </div>
  );
}
