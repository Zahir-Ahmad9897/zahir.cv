'use client';

import Image from 'next/image';
import { ArrowDownRight, Bot } from 'lucide-react';
import { useState } from 'react';

interface HeroProps {
  onOpenAgent: () => void;
}

export default function Hero({ onOpenAgent }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero-radial border-b border-sand/70 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            AI / ML Engineer • Computer Vision • Full-Stack
          </p>

          <h1 className="font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-6xl">
            Hi, I&apos;m{' '}
            <span className="block font-normal italic text-gold">Zahir Ahmad</span>
          </h1>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            BS Computer Software Engineering • UET Mardan • President, SSS
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Building edge-quantized Vision-Language Models, high-precision Computer Vision
            pipelines, and multi-agent software systems. Currently developing{' '}
            <strong className="font-medium text-ink">SmartVet</strong> and preparing Fall 2027 MS
            research in <strong className="font-medium text-ink">AI for Software Engineering</strong>.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-gold"
            >
              <span>Explore Selected Works</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              onClick={onOpenAgent}
              className="inline-flex items-center gap-2 rounded-sm border border-sand bg-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-gold hover:text-gold"
            >
              <Bot className="h-4 w-4 text-gold" />
              <span>Chat With My AI Agent</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center md:col-span-5 md:justify-end">
          <div className="relative h-72 w-72 rounded-full border-8 border-ivory bg-cream p-1.5 shadow-editorial sm:h-80 sm:w-80">
            <div className="relative h-full w-full overflow-hidden rounded-full border border-sand">
              {imgError ? (
                /* Fallback avatar when portrait is missing */
                <div className="flex h-full w-full items-center justify-center bg-cream">
                  <span className="font-serif text-6xl font-semibold text-gold/60">ZA</span>
                </div>
              ) : (
                <Image
                  src="/zahir-portrait.jpg"
                  alt="Zahir Ahmad — AI/ML Engineer"
                  fill
                  priority
                  className="object-cover object-top"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
