import { PROFILE_KB } from '@/data/kb';

export default function Footer() {
  return (
    <footer className="bg-obsidian py-10 text-ivory/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs sm:flex-row">
        <div>
          <span className="font-serif text-base font-semibold text-ivory">
            Zahir<span className="italic text-gold">.</span>
          </span>
          <span className="ml-3 text-ivory/50">
            © {new Date().getFullYear()} {PROFILE_KB.name}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6 text-ivory/60">
          <a href={PROFILE_KB.github} target="_blank" rel="noreferrer" className="hover:text-gold">
            GitHub (30 Repos)
          </a>
          <a href={PROFILE_KB.linkedin} target="_blank" rel="noreferrer" className="hover:text-gold">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE_KB.email}`} className="hover:text-gold">
            {PROFILE_KB.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
