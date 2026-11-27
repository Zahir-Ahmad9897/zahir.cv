import Image from 'next/image';
import { CheckCircle2, FileDown } from 'lucide-react';
import { PROFILE_KB } from '@/data/kb';

export default function About() {
  const highlights = [
    '30 Engineered AI, CV & Web Repositories',
    'Harvard HSIL & Google Antigravity Hackathon Builder',
    'Fall 2027 MS Applicant (AI4SE / SE4AI)',
    'Fluent in English, Urdu & Pashto',
  ];

  return (
    <section id="about" className="border-b border-sand/70 bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl font-semibold uppercase tracking-[0.12em] text-ink sm:text-4xl">
            About <span className="italic font-normal text-gold">Me</span>
          </h2>
          <div className="mx-auto mt-3 h-0.5 w-12 bg-gold" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="flex justify-center md:col-span-4">
            <div className="relative h-80 w-64 overflow-hidden rounded-sm border border-sand bg-cream shadow-editorial">
              <Image
                src="/zahir-portrait.jpg"
                alt="Zahir Ahmad Portrait"
                fill
                className="object-cover object-top grayscale contrast-110 transition duration-500 hover:grayscale-0"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <h3 className="font-serif text-2xl font-medium text-ink">
              Bridging Edge Computer Vision, Multi-Agent AI &amp; Software Engineering
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                I am a 7th-semester undergraduate in{' '}
                <strong className="font-medium text-ink">
                  BS Computer Software Engineering at UET Mardan
                </strong>{' '}
                (CGPA {PROFILE_KB.education.cgpa}) and President of the Southern Students Society
                (SSS). My engineering work focuses on deploying quantized Small Vision-Language
                Models and real-time computer vision systems that operate reliably under real-world
                hardware and connectivity constraints.
              </p>
              <p>
                Alongside leading <strong className="font-medium text-ink">SmartVet</strong>—my
                offline bilingual veterinary diagnostic Final Year Project supervised by Prof. Dr.
                Sadaqat Jan—I collaborated with the Agriculture Department Bio-Lab in Mardan to
                engineer <strong className="font-medium text-ink">TrichoVision</strong> for
                microscopic egg counting, and developed{' '}
                <strong className="font-medium text-ink">irid.ai</strong> for anti-spoofing
                biometric security.
              </p>
              <p>
                As a freelance AI automation and full-stack developer, I build production Next.js,
                FastAPI, LangGraph, and n8n pipelines while preparing for{' '}
                <strong className="font-medium text-ink">Fall 2027 MS admissions</strong> in
                AI-driven Software Engineering.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="/Zahir_Ahmad_Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-gold"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Curriculum Vitae</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
