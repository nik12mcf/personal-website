import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {projects.map((p, i) => {
        const interactive = Boolean(p.href) && !p.comingSoon;

        const card = (
          <div className="mc-slot flex h-full flex-col px-4 py-4 transition-[filter] hover:brightness-105">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-body text-xl text-ink">
                {p.emoji && <span aria-hidden>{p.emoji}</span>}
                <span className={interactive ? "text-emerald" : "text-ink"}>
                  {p.name}
                </span>
              </h3>
              {p.comingSoon ? (
                <span className="mc-sign px-1.5 py-0.5 font-pixel text-[8px] uppercase">
                  Soon
                </span>
              ) : (
                <span className="text-ink-soft">↗</span>
              )}
            </div>

            <p className="flex-1 font-body text-lg leading-snug text-ink-soft">
              {p.description}
            </p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <li
                  key={t}
                  className="border-2 border-ink/30 bg-white/40 px-1.5 py-0.5 font-body text-sm text-ink-soft"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        );

        return (
          <Reveal key={`${p.name}-${i}`} delay={(i % 2) * 80} className="h-full">
            {interactive ? (
              <a
                href={p.href}
                target={p.href!.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="block h-full"
              >
                {card}
              </a>
            ) : (
              <div className="h-full">{card}</div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}
