import { useState } from "react";
import { CONTACT_ASCII } from "../components/AsciiArt";
import {
  SectionDivider,
  TerminalLine,
  TerminalPrompt,
} from "../components/TerminalPrompt";

const CHANNELS = [
  { label: "GITHUB", handle: "github.com/harshulmoon", icon: "[ GH ]" },
  { label: "EMAIL", handle: "harshulmoon@proton.me", icon: "[ @@ ]" },
  { label: "TWITTER", handle: "@harshulmoon", icon: "[ TW ]" },
  { label: "DISCORD", handle: "harshulmoon#0042", icon: "[ DC ]" },
];

type FormFields = { name: string; email: string; message: string };

export default function ContactPage() {
  const [fields, setFields] = useState<FormFields>({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="max-w-3xl" data-ocid="contact-page">
      <div className="border border-border bg-card p-4 mb-6 overflow-x-auto">
        <pre className="font-mono text-xs terminal-glow text-foreground leading-tight whitespace-pre">
          {CONTACT_ASCII}
        </pre>
      </div>

      <SectionDivider label="CONNECT.SYS" />

      <div className="border border-border bg-card mb-6">
        <div className="font-mono text-xs text-foreground/50 tracking-widest px-4 py-2 border-b border-border bg-muted">
          {"// AVAILABLE_CHANNELS"}
        </div>
        {CHANNELS.map((ch) => (
          <div
            key={ch.label}
            className="border-b border-border last:border-b-0 px-4 py-3 font-mono text-sm flex gap-4 hover:bg-foreground hover:text-background transition-smooth group"
            data-ocid={`channel-${ch.label.toLowerCase()}`}
          >
            <span className="text-foreground/40 group-hover:text-background/40 w-12 shrink-0">
              {ch.icon}
            </span>
            <span className="text-foreground/50 group-hover:text-background/50 w-28 shrink-0 tracking-widest">
              {ch.label}
            </span>
            <span className="text-foreground terminal-glow group-hover:text-background group-hover:[text-shadow:none]">
              {ch.handle}
            </span>
          </div>
        ))}
      </div>

      <SectionDivider label="SEND_MESSAGE.EXE" />
      {sent ? (
        <div className="border border-border bg-card p-6">
          <TerminalLine className="text-foreground mb-2">
            message queued successfully
          </TerminalLine>
          <TerminalLine className="text-foreground/60">
            estimated delivery: &lt;24h
          </TerminalLine>
          <TerminalLine className="text-foreground/60">
            transmission id:{" "}
            {Math.random().toString(36).slice(2, 10).toUpperCase()}
          </TerminalLine>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="border border-border bg-card p-4 space-y-4"
          data-ocid="contact-form"
        >
          <div className="font-mono text-xs text-foreground/50 tracking-widest border-b border-border pb-2 mb-2">
            {"// COMPOSE_TRANSMISSION"}
          </div>
          {(["name", "email", "message"] as const).map((field) => (
            <div key={field} className="flex flex-col gap-1">
              <label
                htmlFor={field}
                className="font-mono text-xs text-foreground/60 tracking-widest uppercase"
              >
                {field}_input:
              </label>
              {field === "message" ? (
                <textarea
                  id={field}
                  data-ocid={`input-${field}`}
                  rows={5}
                  required
                  value={fields[field]}
                  onChange={(e) =>
                    setFields((p) => ({ ...p, [field]: e.target.value }))
                  }
                  className="bg-background border border-border text-foreground font-mono text-sm p-2 focus:outline-none focus:border-foreground transition-smooth resize-none"
                  placeholder={`> enter ${field}...`}
                />
              ) : (
                <input
                  id={field}
                  type={field === "email" ? "email" : "text"}
                  data-ocid={`input-${field}`}
                  required
                  value={fields[field]}
                  onChange={(e) =>
                    setFields((p) => ({ ...p, [field]: e.target.value }))
                  }
                  className="bg-background border border-border text-foreground font-mono text-sm p-2 focus:outline-none focus:border-foreground transition-smooth"
                  placeholder={`> enter ${field}...`}
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            data-ocid="submit-contact"
            className="font-mono text-sm border border-foreground px-4 py-2 text-foreground hover:bg-foreground hover:text-background transition-smooth tracking-widest"
          >
            [ SEND_TRANSMISSION ]
          </button>
        </form>
      )}

      <SectionDivider />
      <TerminalPrompt className="mt-4">
        ping harshulmoon.github.io
      </TerminalPrompt>
    </div>
  );
}
