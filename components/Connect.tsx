import { connect, profile } from "@/lib/data";

export default function Connect() {
  return (
    <div className="text-center">
      <h3 className="font-pixel text-base text-ink sm:text-lg">
        {connect.heading}
      </h3>
      <p className="mx-auto mt-4 max-w-xl font-body text-xl text-ink-soft">
        {connect.body}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="mc-btn mc-btn-emerald font-body text-lg"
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
              className="mc-btn font-body text-lg"
            >
              {s.label}
            </a>
          ))}
      </div>
    </div>
  );
}
