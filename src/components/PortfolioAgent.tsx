'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { PREDEFINED_AGENT_PROMPTS } from '@/data/kb';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface PortfolioAgentProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  externalPrompt: string | null;
  clearExternalPrompt: () => void;
}

export default function PortfolioAgent({
  isOpen,
  setIsOpen,
  externalPrompt,
  clearExternalPrompt,
}: PortfolioAgentProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm Zahir Ahmad's Knowledge-Grounded AI Assistant. Ask me anything about his 30 GitHub repositories (including SmartVet, TrichoVision, irid.ai, and CIRO), his Fall 2027 MS research plans, or freelance availability.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const updated: Message[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(updated);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated }),
      });
      const data = await res.json();
      setMessages([...updated, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages([
        ...updated,
        {
          role: 'assistant',
          content: 'Connection interrupted. Please email Zahir at zahirahmad9897@gmail.com.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (externalPrompt) {
      setIsOpen(true);
      sendMessage(externalPrompt);
      clearExternalPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-ink px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory shadow-2xl transition hover:bg-gold"
        >
          <Sparkles className="h-4 w-4 text-gold" />
          <span>Ask Zahir&apos;s AI</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[540px] w-[calc(100vw-2.5rem)] max-w-md flex-col overflow-hidden rounded-sm border border-sand bg-ivory shadow-2xl">
          <div className="flex items-center justify-between border-b border-sand bg-ink px-5 py-4 text-ivory">
            <div className="flex items-center gap-2.5">
              <Bot className="h-5 w-5 text-gold" />
              <div>
                <h3 className="font-serif text-sm font-semibold tracking-wide">
                  Zahir Ahmad &bull; AI Knowledge Agent
                </h3>
                <p className="text-[11px] text-ivory/65">
                  Grounded in 30 Repos, Resume &amp; Research KB
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-sm p-1 text-ivory/70 hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3.5 overflow-y-auto bg-alabaster/70 p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={`${m.role}-${i}`}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-sm px-4 py-3 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-ink text-ivory'
                      : 'border border-sand bg-ivory text-ink shadow-xs'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-sm border border-sand bg-ivory px-4 py-2.5 text-xs text-muted">
                  Querying Zahir&apos;s knowledge base...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-sand/70 bg-ivory px-3 py-2.5">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {PREDEFINED_AGENT_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => sendMessage(item.question)}
                  disabled={loading}
                  className="shrink-0 rounded-full border border-sand bg-alabaster px-3 py-1 text-[11px] font-medium text-ink transition hover:border-gold hover:text-gold"
                >
                  {item.question}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-sand bg-ivory p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask an open question about Zahir..."
              className="flex-1 rounded-sm border border-sand bg-alabaster px-3 py-2 text-xs text-ink outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-sm bg-ink p-2.5 text-ivory transition hover:bg-gold disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
