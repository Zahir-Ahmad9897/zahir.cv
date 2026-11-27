import { PROFILE_KB } from '@/data/kb';

export default function Footer() {
  return (
    <footer className="border-t border-sand/30 bg-obsidian py-10 text-zinc-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs sm:flex-row">
        <div>
          <span className="font-serif text-base font-semibold text-zinc-100">
            Zahir<span className="italic text-gold">.</span>
          </span>
          <span className="ml-3 text-zinc-400">
            © {new Date().getFullYear()} {PROFILE_KB.name}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6 text-zinc-400">
          <a href={PROFILE_KB.github} target="_blank" rel="noreferrer" className="transition hover:text-gold">
            GitHub (30 Repos)
          </a>
          <a href={PROFILE_KB.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-gold">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE_KB.email}`} className="transition hover:text-gold">
            {PROFILE_KB.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
