import { PROFILE_KB } from '@/data/kb';

export default function Skills() {
  return (
    <section id="skills" className="border-b border-sand/70 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl font-semibold uppercase tracking-[0.12em] text-ink sm:text-4xl">
            Professional <span className="italic font-normal text-gold">Skills</span>
          </h2>
          <div className="mx-auto mt-3 h-0.5 w-12 bg-gold" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-sm border border-sand bg-alabaster/60 p-8 shadow-editorial">
            <h3 className="mb-6 font-serif text-lg font-semibold uppercase tracking-wider text-ink">
              AI, Computer Vision &amp; Agentic Systems
            </h3>
            <div className="space-y-5">
              {PROFILE_KB.skills.aiAndVision.map((s) => (
                <div key={s.name}>
                  <div className="mb-1.5 flex justify-between text-xs font-medium text-ink">
                    <span>{s.name}</span>
                    <span className="text-gold">{s.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand">
                    <div
                      className="h-full rounded-full bg-gold"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-sand bg-alabaster/60 p-8 shadow-editorial">
            <h3 className="mb-6 font-serif text-lg font-semibold uppercase tracking-wider text-ink">
              Full-Stack Engineering &amp; Deployment
            </h3>
            <div className="space-y-5">
              {PROFILE_KB.skills.fullStackAndSystems.map((s) => (
                <div key={s.name}>
                  <div className="mb-1.5 flex justify-between text-xs font-medium text-ink">
                    <span>{s.name}</span>
                    <span className="text-gold">{s.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand">
                    <div
                      className="h-full rounded-full bg-gold"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Core Technologies &amp; Frameworks
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {PROFILE_KB.skills.coreTools.map((tool) => (
              <div
                key={tool}
                className="flex items-center justify-center rounded-sm border border-sand bg-alabaster px-4 py-3.5 text-center text-xs font-semibold tracking-wide text-ink transition hover:border-gold hover:text-gold"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
