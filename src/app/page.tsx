'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Timeline from '@/components/Timeline';
import Skills from '@/components/Skills';
import Works from '@/components/Works';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import PortfolioAgent from '@/components/PortfolioAgent';

export default function HomePage() {
  const [agentOpen, setAgentOpen] = useState(false);
  const [externalPrompt, setExternalPrompt] = useState<string | null>(null);

  return (
    <main className="min-h-screen">
      <Navbar onOpenAgent={() => setAgentOpen(true)} />
      <Hero onOpenAgent={() => setAgentOpen(true)} />
      <About />
      <Timeline />
      <Skills />
      <Works onAskAgentAboutRepo={(prompt) => setExternalPrompt(prompt)} />
      <Contact />
      <Footer />

      <PortfolioAgent
        isOpen={agentOpen}
        setIsOpen={setAgentOpen}
        externalPrompt={externalPrompt}
        clearExternalPrompt={() => setExternalPrompt(null)}
      />
    </main>
  );
}
