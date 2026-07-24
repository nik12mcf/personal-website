import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-20 pb-4 pt-2">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 px-6 text-center sm:flex-row">
        <p className="font-body text-base text-white mc-shadow">
          © {profile.name} · crafted with Next.js + Tailwind
        </p>
        <a
          href={profile.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="font-body text-base text-white mc-shadow hover:text-gold"
        >
          view source ↗
        </a>
      </div>
    </footer>
  );
}
