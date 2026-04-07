import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "[home]", to: "/" },
  { label: "[projects]", to: "/projects" },
  { label: "[about]", to: "/about" },
  { label: "[contact]", to: "/contact" },
  { label: "[games]", to: "/games" },
];

const PAGE_TITLES: Record<string, string> = {
  "/": "Home | Compass",
  "/projects": "Projects | Compass",
  "/about": "About | Compass",
  "/contact": "Contact | Compass",
  "/snowrider": "SnowRider | Compass",
  "/crazycattle": "CrazyCattle | Compass",
  "/games": "Games | Compass",
};

function SystemBar() {
  const [time, setTime] = useState(() =>
    new Date().toISOString().replace("T", " // ").slice(0, 22),
  );
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toISOString().replace("T", " // ").slice(0, 22));
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="text-xs text-foreground/70 tracking-widest leading-none">
      {"SYSTEM_STATUS: ONLINE // DATE: "}
      {time}
    </div>
  );
}

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    const title = PAGE_TITLES[location.pathname] ?? "Compass";
    document.title = title;
  }, [location.pathname]);

  const pageLabel =
    PAGE_TITLES[location.pathname]?.split(" |")[0].toUpperCase() ?? "COMPASS";

  return (
    <div className="min-h-screen bg-background text-foreground font-mono flex flex-col relative overflow-hidden">
      {/* Scanlines overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50 scanlines opacity-30"
        aria-hidden="true"
      />

      {/* Header */}
      <header
        className="bg-card border-b border-border sticky top-0 z-40"
        data-ocid="nav"
      >
        <div className="px-4 md:px-8 py-2">
          <div className="text-xs text-foreground/70 tracking-widest mb-1">
            {"[ COMPASS: "}
            {pageLabel}
            {" // USER PORTFOLIO SYSTEM v1.0 ]"}
          </div>
          <SystemBar />
          <div className="border-t border-border mt-2 pt-2 flex items-center justify-between flex-wrap gap-2">
            <Link
              to="/"
              className="text-foreground terminal-glow font-bold tracking-[0.3em] text-sm hover:text-accent-foreground hover:bg-foreground px-1 transition-smooth"
            >
              COMPASS
            </Link>
            <nav className="flex gap-1 flex-wrap" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid={`nav-link-${link.label.replace(/\[|\]/g, "")}`}
                  className={[
                    "text-xs tracking-widest px-2 py-1 transition-smooth border border-transparent",
                    "hover:bg-foreground hover:text-background hover:border-foreground",
                    location.pathname === link.to
                      ? "bg-foreground text-background border-foreground"
                      : "text-foreground",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 px-4 md:px-8 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border px-4 md:px-8 py-2 text-xs text-foreground/60 tracking-widest">
        <div className="border-b border-foreground/20 mb-2" />
        <div className="flex flex-wrap gap-x-4 gap-y-1 justify-between">
          <span>
            {
              "DISK_USAGE: 4.2GB / 10GB [|||||.....] 42% // NETWORK_LATENCY: 18ms"
            }
          </span>
          <span>
            {"© "}
            {new Date().getFullYear()}
            {". "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth"
            >
              Built with love using caffeine.ai
            </a>
          </span>
        </div>
        <div>{"LOGGED_IN_AS: guest // PRESS 'ESC' FOR MAIN MENU"}</div>
      </footer>
    </div>
  );
}
