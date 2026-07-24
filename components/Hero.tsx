import { profile } from "@/lib/data";
import Geo from "./Geo";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 flex items-center justify-center gap-2 font-body text-xl text-white mc-shadow">
          <span className="inline-block h-3 w-3 animate-pulse bg-emerald" />
          {profile.location} — <Geo />
        </p>

        <div className="relative inline-block">
          <h1 className="font-pixel text-3xl leading-[1.5] text-white mc-shadow sm:text-5xl">
            I&apos;m {profile.name}
          </h1>
          <span className="mc-splash absolute -right-6 -top-4 font-body text-xl sm:-right-16 sm:text-2xl">
            now in blocks!
          </span>
        </div>

        <p className="mx-auto mt-8 max-w-xl font-body text-2xl text-white mc-shadow">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="mc-btn font-body text-lg"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
