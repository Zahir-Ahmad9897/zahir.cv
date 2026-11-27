'use client';

import { Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenAgent: () => void;
}

export default function Navbar({ onOpenAgent }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-alabaster/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl font-semibold tracking-tight text-ink">
          Zahir<span className="italic text-gold">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-muted md:flex">
          <a href="#about" className="transition hover:text-ink">
            About
          </a>
          <a href="#timeline" className="transition hover:text-ink">
            Experience
          </a>
          <a href="#skills" className="transition hover:text-ink">
            Skills
          </a>
          <a href="#works" className="transition hover:text-ink">
            Works (30)
          </a>
          <a href="#contact" className="transition hover:text-ink">
            Contact
          </a>
        </nav>

        <button
          onClick={onOpenAgent}
          className="inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-4 py-2 text-xs font-medium tracking-wide text-ivory transition hover:border-gold hover:bg-gold"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Ask AI Agent</span>
        </button>
      </div>
    </header>
  );
}
