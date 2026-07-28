import { profile } from "@/lib/data";
import Geo from "./Geo";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-6 flex items-center gap-2 font-mono text-sm text-muted">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
          {profile.location} — <Geo />
        </p>

        <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          I&apos;m {profile.first}
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent"
            >
              {s.label}
              <span className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
