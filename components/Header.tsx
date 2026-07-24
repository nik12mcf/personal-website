import { profile, sections } from "@/lib/data";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <a
          href="#main"
          className="font-mono text-lg font-semibold tracking-tight text-text transition-colors hover:text-accent"
        >
          {profile.initial}
        </a>

        <nav className="hidden items-center gap-7 sm:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group font-mono text-xs text-muted transition-colors hover:text-text"
            >
              <span className="text-accent-dim group-hover:text-accent">
                {s.num}
              </span>{" "}
              {s.title}
            </a>
          ))}
        </nav>

        <a
          href={profile.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          source ↗
        </a>
      </div>
    </header>
  );
}
