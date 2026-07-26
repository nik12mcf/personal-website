import { education } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <ul className="flex flex-col">
      {education.map((ed, i) => (
        <Reveal as="li" key={`${ed.school}-${i}`} delay={i * 60}>
          <div className="grid grid-cols-1 gap-1 border-t border-border/60 py-5 first:border-t-0 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
            <div>
              <h3 className="text-base font-medium text-text">{ed.school}</h3>
              <p className="mt-0.5 text-sm text-muted">{ed.degree}</p>
            </div>
            <div className="sm:text-right">
              <p className="font-mono text-xs text-muted">{ed.dates}</p>
              {ed.location && (
                <p className="mt-0.5 text-sm text-faint">{ed.location}</p>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
