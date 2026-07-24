import { profile, sections } from "@/lib/data";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto mt-3 max-w-4xl px-4">
        <div className="mc-panel flex items-center justify-between gap-4 px-4 py-2">
          <a
            href="#main"
            className="flex items-center gap-2 font-pixel text-sm text-ink"
          >
            <span
              className="inline-block h-6 w-6"
              style={{
                backgroundColor: "#6aab3d",
                boxShadow: "inset 0 -8px 0 0 #7c5a3c, inset 0 3px 0 0 #83c452",
              }}
              aria-hidden
            />
            {profile.initial}
          </a>

          <nav className="hidden items-center gap-4 sm:flex">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="font-body text-lg text-ink-soft transition-colors hover:text-emerald"
              >
                <span className="text-emerald">{s.num}</span> {s.title}
              </a>
            ))}
          </nav>

          <a
            href={profile.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="font-body text-lg text-ink-soft transition-colors hover:text-emerald"
          >
            source ↗
          </a>
        </div>
      </div>
    </header>
  );
}
