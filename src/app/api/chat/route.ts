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
  if (entry.count >= 25) return false;
  entry.count += 1;
  return true;
}

function deterministicFallback(query: string): string {
  const q = query.toLowerCase();

  // Check 3 research projects specifically
  if (q.includes('research') || q.includes('smartvet') || q.includes('tricho') || q.includes('xray') || q.includes('x-ray') || q.includes('chest')) {
    return `Zahir Ahmad has engineered **3 core research projects**:\n\n1. **SmartVet (FYP — Private):** Offline quantized Small Vision-Language Model (Qwen-VL INT4) diagnosing cattle diseases in **Urdu & Pashto**, supervised by Prof. Dr. Sadaqat Jan.\n2. **TrichoVision (Private):** High-precision **tiled YOLOv8 inference** for automated microscopic egg counting built in collaboration with the **Agriculture Dept. Bio-Lab Mardan**.\n3. **Chest Pneumonia XAI (Private):** Research study evaluating 8 deep architectures (CNNs & Big Transfer) using **Grad-CAM, Grad-CAM++, and LIME** clinical interpretability.\n\nTo schedule a live walkthrough of model weights or architectures, email **${PROFILE_KB.email}**.`;
  }

  const matchedRepo = ALL_REPOSITORIES.find(
    (r) =>
      q.includes(r.id.replace('-', ' ')) ||
      q.includes(r.repoName.toLowerCase()) ||
      q.includes(r.title.split('—')[0].trim().toLowerCase())
  );

  if (matchedRepo) {
    return `**${matchedRepo.title}** (${matchedRepo.visibility}${matchedRepo.isResearch ? ' | Core Research' : ''})\n\n${matchedRepo.deepContext}\n\n**Tech Stack:** ${matchedRepo.stack.join(', ')}${
      matchedRepo.repoUrl ? `\n**Repository:** ${matchedRepo.repoUrl}` : '\n**Access:** Private research repository — email zahirahmad9897@gmail.com for an architecture walkthrough.'
    }`;
  }

  return `I am Zahir Ahmad's AI Assistant. Zahir is a **7th-semester BS Computer Software Engineering** student at **UET Mardan** (CGPA ${PROFILE_KB.education.cgpa}) specializing in **Computer Vision, Quantized VLMs, Agentic AI, and Full-Stack Engineering**.\n\nHe has led **3 core research projects** (*SmartVet*, *TrichoVision*, and *Chest Pneumonia XAI*), built 30 software repositories, and is preparing **Fall 2027 MS research** in AI for Software Engineering. Reach him at **${PROFILE_KB.email}**.`;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') ?? 'visitor';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { reply: 'Rate limit reached (25 requests/min). Please wait a few seconds and try again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages.slice(-8) : [];
    const latestUserMsg = messages[messages.length - 1]?.content?.trim() || '';

    if (!latestUserMsg) {
      return NextResponse.json({ reply: 'Please enter a question about Zahir Ahmad.' }, { status: 400 });
    }

    // Check predefined curated answers for instant reference
    const predefinedHit = PREDEFINED_AGENT_PROMPTS.find(
      (p) => p.question.toLowerCase() === latestUserMsg.toLowerCase()
    );

    // Build comprehensive system prompt with Zahir's 3 research projects, skills, education and repos
    const systemPrompt = buildSystemPrompt(latestUserMsg);

    // Context hint if predefined hit exists to enrich LLM response or provide instant answer
    const contextBonus = predefinedHit
      ? `\nCURATED BASELINE ANSWER (Use as primary ground truth, keep concise and well formatted):\n${predefinedHit.instantAnswer}`
      : '';

    // 1. Try Groq (Llama-3.3-70b-versatile) for refined natural response
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${groqKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            temperature: 0.2,
            max_tokens: 450,
            messages: [
              { role: 'system', content: systemPrompt + contextBonus },
              ...messages,
            ],
          }),
        });

        if (groqRes.ok) {
          const data = await groqRes.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            return NextResponse.json({ reply, provider: 'groq-llama-3.3' });
          }
        }
      } catch {
        // Fall through to Gemini
      }
    }

    // 2. Fallback to Google Gemini (gemini-2.5-flash or gemini-1.5-flash)
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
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
              systemInstruction: { parts: [{ text: systemPrompt + contextBonus }] },
              contents: geminiContents,
              generationConfig: { temperature: 0.2, maxOutputTokens: 450 },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (reply) {
            return NextResponse.json({ reply, provider: 'gemini-2.5-flash' });
          }
        }
      } catch {
        // Fall through to predefined or deterministic
      }
    }

    // 3. Fallback: Return curated instant answer or deterministic fallback
    if (predefinedHit) {
      return NextResponse.json({ reply: predefinedHit.instantAnswer, provider: 'kb-curated' });
    }

    return NextResponse.json({
      reply: deterministicFallback(latestUserMsg),
      provider: 'kb-deterministic',
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          'Hi, I am Zahir Ahmad’s AI Assistant. You can explore his 3 core research projects (SmartVet, TrichoVision, and Chest Pneumonia XAI) and full archive on this page, or reach him directly at zahirahmad9897@gmail.com.',
      },
      { status: 200 }
    );
  }
}
