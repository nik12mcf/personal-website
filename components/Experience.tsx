import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <ul className="flex flex-col gap-2.5">
      {experience.map((job, i) => {
        const Row = (
          <div className="mc-slot grid grid-cols-1 gap-1 px-4 py-3 transition-colors hover:brightness-105 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
            <div>
              <h3 className="font-body text-xl text-ink">
                <span className="text-emerald">{job.title}</span>
                <span className="text-ink-soft"> @ </span>
                <span className="text-ink">{job.company}</span>
              </h3>
              <p className="font-body text-base text-ink-soft">{job.location}</p>
            </div>
            <p className="font-body text-base text-ink-soft sm:text-right">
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
  );
}
