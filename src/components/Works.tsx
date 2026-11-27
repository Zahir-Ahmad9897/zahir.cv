'use client';

import { useState } from 'react';
import { ArrowUpRight, Lock, ShieldCheck, Sparkles, X } from 'lucide-react';
import { ALL_REPOSITORIES, PROFILE_KB, ProjectCategory, ProjectItem } from '@/data/kb';

type FilterTab = 'Featured' | 'All' | ProjectCategory;

interface WorksProps {
  onAskAgentAboutRepo: (prompt: string) => void;
}

export default function Works({ onAskAgentAboutRepo }: WorksProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('Featured');
  const [privateModalRepo, setPrivateModalRepo] = useState<ProjectItem | null>(null);

  const tabs: FilterTab[] = [
    'Featured',
    'All',
    'CV & Vision',
    'Agentic & GenAI',
    'Full-Stack & Systems',
    'DL & Foundations',
  ];

  const filteredRepos = ALL_REPOSITORIES.filter((repo) => {
    if (activeTab === 'Featured') return repo.featured;
    if (activeTab === 'All') return true;
    return repo.category === activeTab;
  });

  return (
    <section id="works" className="border-b border-sand/70 bg-alabaster py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-semibold uppercase tracking-[0.12em] text-ink sm:text-4xl">
            Selected <span className="italic font-normal text-gold">Works</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
            Complete engineering archive across all 30 repositories. Private research &amp;
            production systems include full architectural breakdowns and supervised walkthrough
            requests.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {tabs.map((tab) => {
            const count =
              tab === 'Featured'
                ? ALL_REPOSITORIES.filter((r) => r.featured).length
                : tab === 'All'
                  ? ALL_REPOSITORIES.length
                  : ALL_REPOSITORIES.filter((r) => r.category === tab).length;

            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  active
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-sand bg-ivory text-muted hover:border-gold hover:text-ink'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => (
            <article
              key={repo.id}
              className="flex flex-col justify-between rounded-sm border border-sand bg-ivory p-6 shadow-editorial transition hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-editorial-hover"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    {repo.category}
                  </span>

                  {repo.visibility === 'Private' ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-cream px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                      <Lock className="h-2.5 w-2.5" />
                      Private
                    </span>
                  ) : (
                    <span className="rounded-full border border-sand bg-alabaster px-2.5 py-0.5 text-[10px] font-medium text-muted">
                      {repo.language}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
                  {repo.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">{repo.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {repo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm bg-alabaster px-2 py-1 text-[11px] font-medium text-ink/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-sand/70 pt-4">
                {repo.visibility === 'Public' && repo.repoUrl ? (
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-ink transition hover:text-gold"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    onClick={() => setPrivateModalRepo(repo)}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold-dark transition hover:text-ink"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Request Walkthrough</span>
                  </button>
                )}

                <button
                  onClick={() =>
                    onAskAgentAboutRepo(`Explain the architecture and impact of ${repo.title}.`)
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted transition hover:text-gold"
                  title="Ask AI Agent about this project"
                >
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  <span>Ask AI</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {activeTab === 'Featured' && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab('All')}
              className="rounded-sm border border-ink bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-ivory"
            >
              Show All 30 Repositories
            </button>
          </div>
        )}
      </div>

      {privateModalRepo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-sm border border-sand bg-ivory p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  <Lock className="h-3.5 w-3.5" />
                  Private Research &amp; IP Repository
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                  {privateModalRepo.title}
                </h3>
              </div>
              <button
                onClick={() => setPrivateModalRepo(null)}
                className="rounded-sm p-1 text-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {privateModalRepo.deepContext}
            </p>

            <div className="mt-5 rounded-sm border border-sand bg-alabaster p-4 text-xs text-ink">
              To inspect source code, model weights, or evaluation notebooks for{' '}
              <strong>{privateModalRepo.repoName}</strong>, request a supervised walkthrough directly
              via email:
              <div className="mt-2 font-mono text-gold-dark">{PROFILE_KB.email}</div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                onClick={() => {
                  const title = privateModalRepo.title;
                  setPrivateModalRepo(null);
                  onAskAgentAboutRepo(`Give me a deep technical breakdown of ${title}.`);
                }}
                className="rounded-sm border border-sand px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink hover:border-gold"
              >
                Ask AI Agent Details
              </button>
              <a
                href={`mailto:${PROFILE_KB.email}?subject=${encodeURIComponent(
                  `Code Walkthrough Request: ${privateModalRepo.repoName}`
                )}`}
                className="rounded-sm bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-gold"
              >
                Email Request
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
