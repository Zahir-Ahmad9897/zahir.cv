import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_REPOSITORIES,
  PREDEFINED_AGENT_PROMPTS,
  PROFILE_KB,
  buildSystemPrompt,
} from '@/data/kb';

export const runtime = 'edge';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

function deterministicFallback(query: string): string {
  const q = query.toLowerCase();
  const matchedRepo = ALL_REPOSITORIES.find(
    (r) =>
      q.includes(r.id.replace('-', ' ')) ||
      q.includes(r.repoName.toLowerCase()) ||
      q.includes(r.title.split('—')[0].trim().toLowerCase())
  );

  if (matchedRepo) {
    return `**${matchedRepo.title}** (${matchedRepo.visibility})\n\n${matchedRepo.deepContext}\n\n**Tech Stack:** ${matchedRepo.stack.join(', ')}${
      matchedRepo.repoUrl ? `\n**Repository:** ${matchedRepo.repoUrl}` : '\n**Access:** Private repository — use the "Request Walkthrough" button on the project card to schedule a demo.'
    }`;
  }

  return `I'm Zahir Ahmad's Portfolio Assistant. Zahir is a **7th-semester BS Computer Software Engineering** student at **UET Mardan** (CGPA ${PROFILE_KB.education.cgpa}) specializing in **Computer Vision, Quantized VLMs, Agentic AI, and Full-Stack Next.js/FastAPI development**.\n\nYou can ask me about any of his **30 repositories** (including *SmartVet*, *TrichoVision*, *irid.ai*, *CIRO*, and *MailFilter Studio*), his **Fall 2027 MS research plans**, or reach him at **${PROFILE_KB.email}**.`;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') ?? 'visitor';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { reply: 'Rate limit reached (20 requests/min). Please wait a few seconds and try again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages.slice(-6) : [];
    const latestUserMsg = messages[messages.length - 1]?.content?.trim() || '';

    if (!latestUserMsg) {
      return NextResponse.json({ reply: 'Please enter a question about Zahir Ahmad.' }, { status: 400 });
    }

    const predefinedHit = PREDEFINED_AGENT_PROMPTS.find(
      (p) => p.question.toLowerCase() === latestUserMsg.toLowerCase()
    );
    if (predefinedHit) {
      return NextResponse.json({ reply: predefinedHit.instantAnswer, provider: 'kb-instant' });
    }

    const systemPrompt = buildSystemPrompt(latestUserMsg);

    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          temperature: 0.25,
          max_tokens: 450,
          messages: [{ role: 'system', content: systemPrompt }, ...messages],
        }),
      });

      if (groqRes.ok) {
        const data = await groqRes.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (reply) {
          return NextResponse.json({ reply, provider: 'groq-llama-3.3' });
        }
      }
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const geminiContents = messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: geminiContents,
            generationConfig: { temperature: 0.25, maxOutputTokens: 450 },
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          return NextResponse.json({ reply, provider: 'gemini-2.5-flash' });
        }
      }
    }

    return NextResponse.json({
      reply: deterministicFallback(latestUserMsg),
      provider: 'kb-deterministic',
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          'I encountered a temporary network issue. You can explore all 30 repositories right on this page or email Zahir directly at zahirahmad9897@gmail.com.',
      },
      { status: 200 }
    );
  }
}
