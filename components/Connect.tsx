import { connect, profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Connect() {
  return (
    <Reveal>
      <div className="rounded-2xl border border-border bg-bg-soft/40 p-8 sm:p-10">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {connect.heading}
        </h3>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          {connect.body}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-[#05201a] transition-transform hover:-translate-y-0.5"
          >
            Say hello ↗
          </a>
          {profile.socials
            .filter((s) => s.label !== "Email")
            .map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-5 py-2.5 text-sm text-text transition-colors hover:border-accent-dim/60 hover:text-accent"
              >
                {s.label}
              </a>
            ))}
        </div>
      </div>
    </Reveal>
  );
}
