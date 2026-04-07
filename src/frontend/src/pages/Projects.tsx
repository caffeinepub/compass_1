import { PROJECTS_ASCII } from "../components/AsciiArt";
import {
  SectionDivider,
  TerminalLine,
  TerminalPrompt,
} from "../components/TerminalPrompt";

const PROJECTS = [
  {
    id: "01",
    name: "COMPASS_PORTFOLIO",
    status: "ACTIVE",
    lang: "TS/REACT",
    desc: "Personal portfolio system. Terminal aesthetic. Full-stack on Internet Computer.",
    tags: ["react", "motoko", "icp"],
  },
  {
    id: "02",
    name: "SNOWRIDER_3D",
    status: "DEPLOYED",
    lang: "THREE.JS",
    desc: "3D infinite runner snowboarding game. Procedurally generated terrain. WebGL renderer.",
    tags: ["webgl", "three.js", "game"],
  },
  {
    id: "03",
    name: "CRAZYCATTLE_3D",
    status: "DEPLOYED",
    lang: "UNITY/WASM",
    desc: "Browser-based cattle chaos game. Physics engine. WebAssembly compiled from Unity.",
    tags: ["unity", "wasm", "game"],
  },
  {
    id: "04",
    name: "TERMINAL_UI_LIB",
    status: "WIP",
    lang: "TS",
    desc: "Retro terminal component library for modern web apps. Zero dependencies. CSS-only animations.",
    tags: ["typescript", "ui", "library"],
  },
  {
    id: "05",
    name: "DIGITAL_GARDEN",
    status: "PLANNING",
    lang: "MD/ASTRO",
    desc: "Knowledge base and technical writing. Interconnected notes on dev, design, and systems.",
    tags: ["astro", "markdown", "blog"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl" data-ocid="projects-page">
      <div className="border border-border bg-card p-4 mb-6 overflow-x-auto">
        <pre className="font-mono text-xs terminal-glow text-foreground leading-tight whitespace-pre">
          {PROJECTS_ASCII}
        </pre>
      </div>

      <SectionDivider label="SCANNING PROJECT INDEX" />

      <div className="space-y-1 mb-6">
        <TerminalLine className="text-foreground">
          found {PROJECTS.length} projects in registry
        </TerminalLine>
        <TerminalLine className="text-foreground/60">
          {"sorting by: relevance // filter: all"}
        </TerminalLine>
      </div>

      <div className="space-y-0 border border-border" data-ocid="project-list">
        <div className="font-mono text-xs text-foreground/50 tracking-widest px-4 py-2 border-b border-border bg-muted flex gap-4">
          <span className="w-8">ID</span>
          <span className="w-48">PROJECT_NAME</span>
          <span className="w-20">STATUS</span>
          <span className="w-24">LANG</span>
          <span className="flex-1">DESCRIPTION</span>
        </div>

        {PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className="border-b border-border last:border-b-0 hover:bg-foreground hover:text-background transition-smooth group"
            data-ocid={`project-row-${proj.id}`}
          >
            <div className="font-mono text-xs px-4 py-3 flex gap-4 items-start flex-wrap">
              <span className="w-8 text-foreground/50 group-hover:text-background/50">
                [{proj.id}]
              </span>
              <span className="w-48 font-bold tracking-widest text-foreground terminal-glow group-hover:text-background group-hover:[text-shadow:none]">
                {proj.name}
              </span>
              <span
                className={`w-20 group-hover:text-background ${
                  proj.status === "ACTIVE" || proj.status === "DEPLOYED"
                    ? "text-foreground"
                    : "text-foreground/50"
                }`}
              >
                {proj.status}
              </span>
              <span className="w-24 text-foreground/70 group-hover:text-background/70">
                {proj.lang}
              </span>
              <span className="flex-1 text-foreground/80 group-hover:text-background/80">
                {proj.desc}
              </span>
            </div>
            <div className="font-mono text-xs px-4 pb-2 flex gap-2 flex-wrap">
              {proj.tags.map((t) => (
                <span
                  key={t}
                  className="border border-foreground/30 px-1 text-foreground/50 group-hover:border-background/30 group-hover:text-background/50"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <SectionDivider />
      <TerminalPrompt className="mt-4">ls -la ./projects</TerminalPrompt>
    </div>
  );
}
