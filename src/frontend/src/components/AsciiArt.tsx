interface AsciiArtProps {
  text: string;
  className?: string;
}

// Figlet-style block letters for ASCII art
const LETTERS: Record<string, string[]> = {
  h: ["|  |", "|--|", "|  |"],
  a: [" /\\ ", "/--\\", "/  \\"],
  r: ["|\\  ", "|-\\ ", "|  \\"],
  s: [" ___", "|__ ", "___|"],
  u: ["|  |", "|  |", "|__|"],
  l: ["|   ", "|   ", "|___"],
  m: ["|\\/|", "|  |", "|  |"],
  o: [" __ ", "|  |", "|__|"],
  n: ["|\\ |", "| \\|", "|  |"],
  p: ["|\\  ", "|-- ", "|   "],
  j: ["  | ", "  | ", "\\_/ "],
  e: [" ___", "|-- ", "|___"],
  c: [" ___", "|   ", "|___"],
  t: ["---", " | ", " | "],
  b: ["|\\  ", "|-- ", "|__ "],
  i: ["---", " | ", "---"],
  d: ["|\\ ", "| \\", "|_/"],
  g: [" __ ", "| --|", "|__ |"],
  f: ["____", "|-- ", "|   "],
  k: ["| /", "|/ ", "|\\ "],
  w: ["|  |", "|/\\|", "/  \\"],
  x: ["\\ /", " X ", "/ \\"],
  y: ["\\ /", " | ", " | "],
  z: ["___", " / ", "/__"],
  " ": ["    ", "    ", "    "],
};

export function AsciiWordArt({ text, className = "" }: AsciiArtProps) {
  const chars = text.toLowerCase().split("");
  const rows = 3;
  const lines: string[] = [];

  for (let row = 0; row < rows; row++) {
    const line = chars
      .map((ch) => {
        const letter = LETTERS[ch] ?? LETTERS[" "];
        return letter[row] ?? "    ";
      })
      .join("  ");
    lines.push(line);
  }

  return (
    <pre
      className={`font-mono text-foreground terminal-glow leading-tight select-none ${className}`}
      aria-label={text}
    >
      {lines.join("\n")}
    </pre>
  );
}

// Full figlet-style "harshulmoon" in large ASCII block
export const HARSHULMOON_ASCII = `
 _                     _               _                               
| |__   __ _ _ __ ___ | |__  _   _  | |_ __ ___   ___   ___  _ __  
| '_ \\ / _\` | '__/ __|| '_ \\| | | | | | '_ \` _ \\ / _ \\ / _ \\| '_ \\ 
| | | | (_| | |  \\__ \\| | | | |_| | | | | | | | | (_) | (_) | | | |
|_| |_|\\__,_|_|  |___/|_| |_|\\__,_| |_|_| |_| |_|\\___/ \\___/|_| |_|
`.trim();

export const COMPASS_ASCII = `
  ___  ___  __  __ ____   _    ____ ____ 
 / __|/ _ \\|  \\/  |  _ \\ / \\  / ___/ ___|
| |  | | | | |\\/| | |_) / _ \\ \\___ \\___ \\
| |__| |_| | |  | |  __/ ___ \\ ___) |__) |
 \\___\\___/|_|  |_|_| /_/   \\_\\____/____/
`.trim();

export const PROJECTS_ASCII = `
 ____  ____   ___      _ _____ ____ _____ ____  
|  _ \\|  _ \\ / _ \\    | | ____/ ___|_   _/ ___| 
| |_) | |_) | | | |_  | |  _|| |     | | \\___ \\ 
|  __/|  _ <| |_| | |_| | |__| |___  | |  ___) |
|_|   |_| \\_\\\\___/ \\___/|_____\\____| |_| |____/ 
`.trim();

export const ABOUT_ASCII = `
    _    ____   ___  _   _ _____ 
   / \\  | __ ) / _ \\| | | |_   _|
  / _ \\ |  _ \\| | | | | | | | |  
 / ___ \\| |_) | |_| | |_| | | |  
/_/   \\_\\____/ \\___/ \\___/  |_|  
`.trim();

export const CONTACT_ASCII = `
  ____ ___  _   _ _____  _    ____ _____ 
 / ___/ _ \\| \\ | |_   _|/ \\  / ___|_   _|
| |  | | | |  \\| | | | / _ \\| |     | |  
| |__| |_| | |\\  | | |/ ___ \\ |___  | |  
 \\____\\___/|_| \\_| |_/_/   \\_\\____| |_|  
`.trim();
