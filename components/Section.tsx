import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  num: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, num, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="mb-10 flex items-baseline gap-3">
            <span className="font-mono text-sm text-accent-dim">{num}</span>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
