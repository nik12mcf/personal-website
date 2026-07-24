import { education } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <ul className="flex flex-col gap-2.5">
      {education.map((ed, i) => (
        <Reveal as="li" key={`${ed.school}-${i}`} delay={i * 60}>
          <div className="mc-slot grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
            <div>
              <h3 className="font-body text-xl text-ink">{ed.school}</h3>
              <p className="font-body text-base text-ink-soft">{ed.degree}</p>
            </div>
            <div className="sm:text-right">
              <p className="font-body text-base text-ink-soft">{ed.dates}</p>
              <p className="font-body text-base text-ink-soft">{ed.location}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
