import { ABOUT_ASCII } from "../components/AsciiArt";
import {
  SectionDivider,
  TerminalLine,
  TerminalPrompt,
} from "../components/TerminalPrompt";

const SKILLS = [
  {
    cat: "LANGUAGES",
    items: ["TypeScript", "JavaScript", "Motoko", "Rust", "Python"],
  },
  {
    cat: "FRONTEND",
    items: ["React", "Tailwind CSS", "Three.js", "WebGL", "Vite"],
  },
  {
    cat: "BACKEND",
    items: ["Node.js", "ICP/Motoko", "Cloudflare Workers", "PostgreSQL"],
  },
  { cat: "TOOLS", items: ["Git", "Docker", "Figma", "VS Code", "Linux"] },
];

const TIMELINE = [
  { year: "2024", event: "Launched personal portfolio on Internet Computer" },
  { year: "2023", event: "Built SnowRider 3D — WebGL browser game" },
  { year: "2022", event: "Started developing CrazyCattle game engine" },
  { year: "2021", event: "First open source library published" },
  { year: "2020", event: "Began journey as full-stack developer" },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl" data-ocid="about-page">
      <div className="border border-border bg-card p-4 mb-6 overflow-x-auto">
        <pre className="font-mono text-xs terminal-glow text-foreground leading-tight whitespace-pre">
          {ABOUT_ASCII}
        </pre>
      </div>

      <SectionDivider label="USER_PROFILE.SYS" />

      <div className="border border-border bg-card p-4 mb-6 font-mono text-sm">
        <div className="text-foreground/50 text-xs mb-3 tracking-widest">
          {"// BIOGRAPHICAL_DATA"}
        </div>
        <div className="space-y-2">
          <TerminalLine className="text-foreground">
            harshulmoon :: developer + designer + creative technologist
          </TerminalLine>
          <TerminalLine className="text-foreground/80">
            navigating the digital frontier since 2020
          </TerminalLine>
          <TerminalLine className="text-foreground/70">
            passionate about building tools that feel like magic
          </TerminalLine>
          <TerminalLine className="text-foreground/70">
            terminal aesthetics. clean code. zero border-radius.
          </TerminalLine>
          <TerminalLine className="text-foreground/60">
            currently: building things on the internet computer
          </TerminalLine>
        </div>
      </div>

      <SectionDivider label="SKILLS_MATRIX" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border mb-6">
        {SKILLS.map((skill, i) => (
          <div
            key={skill.cat}
            className={[
              "p-4 font-mono",
              i % 2 === 0 ? "bg-card" : "bg-background",
              i < SKILLS.length - 2 ? "border-b border-border" : "",
              i % 2 === 0 ? "md:border-r border-border" : "",
            ].join(" ")}
          >
            <div className="text-xs text-foreground/50 tracking-widest mb-2">
              [{skill.cat}]
            </div>
            <div className="flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span
                  key={item}
                  className="text-xs border border-foreground/30 px-1 text-foreground/80 hover:bg-foreground hover:text-background transition-smooth"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <SectionDivider label="ACTIVITY_LOG" />
      <div className="border border-border bg-card" data-ocid="timeline">
        {TIMELINE.map((entry) => (
          <div
            key={entry.year}
            className="border-b border-border last:border-b-0 px-4 py-3 flex gap-6 font-mono text-sm hover:bg-foreground hover:text-background transition-smooth group"
          >
            <span className="text-foreground/50 group-hover:text-background/50 w-12 shrink-0">
              {entry.year}
            </span>
            <span className="text-foreground/80 group-hover:text-background/80">
              {">"} {entry.event}
            </span>
          </div>
        ))}
      </div>

      <SectionDivider />
      <TerminalPrompt className="mt-4">cat ./about/bio.txt</TerminalPrompt>
    </div>
  );
}
