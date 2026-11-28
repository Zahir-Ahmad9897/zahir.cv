'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, HelpCircle, Send, Sparkles, X } from 'lucide-react';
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
      content: 'Hi, I am AI Assistant. How can I help you?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPrompts, setShowPrompts] = useState(true);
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
          content: 'Connection interrupted. Please reach out to Zahir directly at zahirahmad9897@gmail.com.',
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
      {/* Floating launcher trigger - perfectly sized for mobile touch & desktop */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ink px-4 py-3 sm:px-5 sm:py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory shadow-2xl transition hover:bg-gold active:scale-95"
          aria-label="Open AI Assistant"
        >
          <Sparkles className="h-4 w-4 text-gold" />
          <span>Ask Zahir&apos;s AI</span>
        </button>
      )}

      {/* Main Agent Modal - Fully Responsive across Android, iOS & Desktop screens */}
      {isOpen && (
        <div className="fixed inset-x-2 bottom-2 z-50 flex h-[85vh] max-h-[600px] flex-col overflow-hidden rounded-md border border-sand bg-ivory shadow-2xl sm:bottom-5 sm:right-5 sm:left-auto sm:w-[420px] sm:rounded-sm">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-sand bg-ink px-4 py-3 sm:px-5 sm:py-3.5 text-ivory">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory/10">
                <Bot className="h-4 w-4 text-gold" />
              </div>
              <div>
                <h3 className="font-serif text-xs sm:text-sm font-semibold tracking-wide">
                  Zahir Ahmad &bull; AI Assistant
                </h3>
                <p className="text-[10px] text-ivory/70">
                  Grounded in Research, 30 Repos &amp; Resume
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-sm p-1.5 text-ivory/70 transition hover:bg-ivory/10 hover:text-ivory"
              aria-label="Close Assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Conversation Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-alabaster/70 p-3 sm:p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={`${m.role}-${i}`}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-sm px-3.5 py-2.5 text-xs leading-relaxed ${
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
                <div className="inline-flex items-center gap-2 rounded-sm border border-sand bg-ivory px-3.5 py-2 text-xs text-muted">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold"></span>
                  Refining answer with Zahir&apos;s Knowledge Base...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Predefined Questions - Stacked Vertically as requested */}
          <div className="border-t border-sand/70 bg-ivory px-3 py-2 sm:px-3.5">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-muted">
              <span className="inline-flex items-center gap-1">
                <HelpCircle className="h-3 w-3 text-gold" />
                Frequently Asked:
              </span>
              <button
                onClick={() => setShowPrompts(!showPrompts)}
                className="text-[10px] uppercase tracking-wider text-gold hover:underline"
              >
                {showPrompts ? 'Hide' : 'Show'}
              </button>
            </div>

            {showPrompts && (
              <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto pr-0.5">
                {PREDEFINED_AGENT_PROMPTS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => sendMessage(item.question)}
                    disabled={loading}
                    className="w-full text-left rounded-sm border border-sand/80 bg-alabaster px-3 py-1.5 text-[11px] font-medium text-ink transition hover:border-gold hover:bg-cream active:bg-sand/40 disabled:opacity-50"
                  >
                    {item.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-sand bg-ivory p-2.5 sm:p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Zahir..."
              className="flex-1 rounded-sm border border-sand bg-alabaster px-3 py-2 text-xs text-ink outline-none transition focus:border-gold"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-sm bg-ink p-2 sm:p-2.5 text-ivory transition hover:bg-gold disabled:opacity-40"
              aria-label="Send question"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
