import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  num: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, num, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-28 py-6">
      <div className="mx-auto max-w-4xl px-4">
        <Reveal>
          <div className="mc-panel px-5 py-5 sm:px-7 sm:py-6">
            <div className="mb-6 flex items-center gap-3">
              <span className="mc-sign px-2 py-1 font-pixel text-xs">{num}</span>
              <h2 className="font-pixel text-lg text-ink sm:text-xl">{title}</h2>
            </div>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
