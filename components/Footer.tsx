import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 px-6 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-faint">
          © {profile.name} · Built with Next.js + Tailwind
        </p>
        <a
          href={profile.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs text-faint transition-colors hover:text-accent"
        >
          view source ↗
        </a>
      </div>
    </footer>
  );
}
