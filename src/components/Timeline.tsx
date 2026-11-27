import { PROFILE_KB } from '@/data/kb';

export default function Timeline() {
  return (
    <section id="timeline" className="border-b border-sand/70 bg-alabaster py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl font-semibold uppercase tracking-[0.12em] text-ink sm:text-4xl">
            Experience &amp; <span className="italic font-normal text-gold">Education</span>
          </h2>
          <div className="mx-auto mt-3 h-0.5 w-12 bg-gold" />
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-sand md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">
            {PROFILE_KB.experience.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.role}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold bg-ivory md:left-1/2" />

                  <div
                    className={`ml-10 w-auto rounded-sm border border-sand bg-ivory p-6 shadow-editorial md:ml-0 md:w-[45%] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                      {item.period}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{item.role}</h3>
                    <p className="text-xs font-medium text-muted">{item.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.details}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
