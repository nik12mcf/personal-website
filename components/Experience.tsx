import { experience, skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <>
      <ul className="flex flex-col">
      {experience.map((job, i) => {
        const Row = (
          <div className="group grid grid-cols-1 gap-1 border-t border-border/60 py-5 transition-colors first:border-t-0 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
            <div>
              <h3 className="text-base font-medium text-text">
                <span className="transition-colors group-hover:text-accent">
                  {job.title}
                </span>
                <span className="text-faint"> @ </span>
                <span className="text-muted">{job.company}</span>
              </h3>
              {job.location && (
                <p className="mt-0.5 text-sm text-faint">{job.location}</p>
              )}
              {job.summary && (
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted">
                  {job.summary}
                </p>
              )}
            </div>
            <p className="font-mono text-xs text-muted sm:text-right">
              {job.dates}
            </p>
          </div>
        );

        return (
          <Reveal as="li" key={`${job.company}-${i}`} delay={i * 60}>
            {job.href ? (
              <a
                href={job.href}
                target={job.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="block"
              >
                {Row}
              </a>
            ) : (
              Row
            )}
          </Reveal>
        );
      })}
      </ul>

      <div className="mt-10 border-t border-border/60 pt-6">
        <p className="mb-3 font-mono text-xs uppercase tracking-wider text-accent-dim">
          Skills
        </p>
        <ul className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <li
              key={s}
              className="rounded-md border border-border/70 bg-bg-soft/40 px-2.5 py-1 font-mono text-xs text-muted"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
