'use client';

import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

interface NavbarProps {
  onOpenAgent: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#timeline', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#works', label: 'Works (30)' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onOpenAgent }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-alabaster/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl font-semibold tracking-tight text-ink">
          Zahir<span className="italic text-gold">.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-muted md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Theme switcher */}
          <ThemeToggle />

          <button
            onClick={onOpenAgent}
            className="inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-4 py-2 text-xs font-medium tracking-wide text-ivory transition hover:border-gold hover:bg-gold"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span className="hidden sm:inline">Ask AI Agent</span>
            <span className="sm:hidden">Ask AI</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-sm p-1.5 text-ink transition hover:text-gold md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav className="border-t border-sand/70 bg-alabaster/95 px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium uppercase tracking-[0.16em] text-muted transition hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
