'use client';

import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE_KB } from '@/data/kb';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE_KB.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const subject = formData.get('subject');
    const message = formData.get('message');
    setSubmitted(true);
    window.location.href = `mailto:${PROFILE_KB.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject} — from ${name}`
    )}&body=${encodeURIComponent(String(message))}`;
  };

  return (
    <section id="contact" className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl font-semibold uppercase tracking-[0.12em] text-ink sm:text-4xl">
            Get In <span className="italic font-normal text-gold">Touch</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
            Open to Fall 2027 MS research supervision, AI/Computer Vision engineering roles, and
            full-stack freelance collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-4 md:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your Name"
                className="w-full rounded-sm border border-sand bg-alabaster px-4 py-3 text-sm text-ink outline-none transition focus:border-gold"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your Email"
                className="w-full rounded-sm border border-sand bg-alabaster px-4 py-3 text-sm text-ink outline-none transition focus:border-gold"
              />
            </div>

            <input
              name="subject"
              required
              placeholder="Subject (e.g., MS Supervision, Freelance AI Project, Private Repo Access)"
              className="w-full rounded-sm border border-sand bg-alabaster px-4 py-3 text-sm text-ink outline-none transition focus:border-gold"
            />

            <textarea
              name="message"
              rows={5}
              required
              placeholder="Write your message..."
              className="w-full rounded-sm border border-sand bg-alabaster px-4 py-3 text-sm text-ink outline-none transition focus:border-gold"
            />

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-gold sm:w-auto"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{submitted ? 'Opening Mail Client...' : 'Send Message'}</span>
            </button>
          </form>

          <div className="flex flex-col justify-between rounded-sm border border-sand bg-alabaster p-8 shadow-editorial md:col-span-5">
            <div>
              <h3 className="font-serif text-lg font-semibold uppercase tracking-wider text-ink">
                Contact Information
              </h3>

              <div className="mt-6 space-y-4 text-sm text-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{PROFILE_KB.location}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-gold" />
                    <span className="text-ink">{PROFILE_KB.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="rounded-sm border border-sand bg-ivory p-1.5 text-muted hover:text-ink"
                    title="Copy email"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-gold" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>{PROFILE_KB.phone}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-sand pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                Profiles
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE_KB.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-sand bg-ivory px-3.5 py-2 text-xs font-medium text-ink transition hover:border-gold hover:text-gold"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE_KB.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-sand bg-ivory px-3.5 py-2 text-xs font-medium text-ink transition hover:border-gold hover:text-gold"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
