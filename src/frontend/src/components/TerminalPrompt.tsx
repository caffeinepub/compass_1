interface TerminalPromptProps {
  children?: React.ReactNode;
  user?: string;
  className?: string;
}

export function TerminalLine({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`font-mono text-sm leading-relaxed ${className}`}>
      <span className="text-foreground/50 mr-2">&gt;</span>
      <span>{children}</span>
    </div>
  );
}

export function TerminalPrompt({
  children,
  user = "USER@COMPASS",
  className = "",
}: TerminalPromptProps) {
  return (
    <div className={`font-mono text-sm flex items-center gap-1 ${className}`}>
      <span className="text-foreground/70">{user}:~$</span>
      <span>{children}</span>
      <span
        className="inline-block w-2 h-4 bg-foreground cursor-blink"
        aria-hidden="true"
      />
    </div>
  );
}

export function SectionDivider({ label }: { label?: string }) {
  const line = "─".repeat(60);
  return (
    <div className="font-mono text-xs text-foreground/40 my-4 tracking-wide">
      {label
        ? `┌── ${label} ${"─".repeat(Math.max(0, 55 - label.length))}┐`
        : line}
    </div>
  );
}
