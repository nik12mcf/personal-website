import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((p, i) => {
        const interactive = Boolean(p.href) && !p.comingSoon;

        const card = (
          <div
            className={`flex h-full flex-col rounded-xl border border-border bg-bg-soft/40 p-5 transition-all duration-300 ${
              interactive
                ? "group-hover:-translate-y-0.5 group-hover:border-accent-dim/50 group-hover:bg-bg-soft"
                : ""
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-medium text-text">
                {p.emoji && <span aria-hidden>{p.emoji}</span>}
                <span
                  className={interactive ? "group-hover:text-accent" : ""}
                >
                  {p.name}
                </span>
              </h3>
              {p.comingSoon ? (
                <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-faint">
                  Soon
                </span>
              ) : (
                <span className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                  ↗
                </span>
              )}
            </div>

            <p className="flex-1 text-sm leading-relaxed text-muted">
              {p.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-border/70 px-2 py-0.5 font-mono text-[11px] text-faint"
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
                className="group block h-full"
              >
                {card}
              </a>
            ) : (
              <div className="group h-full">{card}</div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}
