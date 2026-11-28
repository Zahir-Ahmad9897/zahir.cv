import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_REPOSITORIES,
  PREDEFINED_AGENT_PROMPTS,
  PROFILE_KB,
  buildSystemPrompt,
} from '@/data/kb';

export const runtime = 'edge';

function deterministicFallback(query: string): string {
  const q = query.toLowerCase();

  // 1. Direct match with curated prompt questions or keywords
  for (const prompt of PREDEFINED_AGENT_PROMPTS) {
    const questionLower = prompt.question.toLowerCase();
    if (q === questionLower || q.includes(prompt.id) || questionLower.includes(q)) {
      return prompt.instantAnswer;
    }
  }

  // 2. Specific matching for research projects
  if (
    q.includes('research') ||
    q.includes('smartvet') ||
    q.includes('tricho') ||
    q.includes('yolo26') ||
    q.includes('xray') ||
    q.includes('x-ray') ||
    q.includes('chest')
  ) {
    return `Zahir Ahmad has engineered **3 core research projects**:\n\n1. **SmartVet (FYP — Private):** Offline quantized Small Vision-Language Model (Qwen-VL INT4) diagnosing cattle diseases in **Urdu & Pashto**, supervised by Prof. Dr. Sadaqat Jan.\n2. **TrichoVision (Bio-Lab Partnership — Private):** High-precision **tiled YOLO26 inference** for automated microscopic egg counting built with the **Agriculture Dept. Bio-Lab Mardan**.\n3. **Chest Pneumonia XAI (Private):** Research benchmark evaluating 8 deep architectures (CNNs & Big Transfer) using **Grad-CAM, Grad-CAM++, and LIME** clinical interpretability.\n\nTo inspect model weights or request a walkthrough, email **${PROFILE_KB.email}**.`;
  }

  // 3. Match specific projects by title or keywords
  const matchedRepo = ALL_REPOSITORIES.find(
    (r) =>
      q.includes(r.id.replace('-', ' ')) ||
      q.includes(r.repoName.toLowerCase()) ||
      q.includes(r.title.split('—')[0].trim().toLowerCase())
  );

  if (matchedRepo) {
    return `**${matchedRepo.title}** (${matchedRepo.visibility}${matchedRepo.isResearch ? ' | Core Research' : ''})\n\n${matchedRepo.deepContext}\n\n**Tech Stack:** ${matchedRepo.stack.join(', ')}${
      matchedRepo.repoUrl ? `\n**Repository:** ${matchedRepo.repoUrl}` : '\n**Access:** Private repository — email zahirahmad9897@gmail.com for an architecture walkthrough.'
    }`;
  }

  // 4. Default comprehensive intro about Zahir
  return `I am Zahir Ahmad's AI Assistant. Zahir is a **7th-semester BS Computer Software Engineering** student at **UET Mardan** (CGPA ${PROFILE_KB.education.cgpa}) specializing in **Computer Vision, Quantized VLMs, Agentic AI, and Full-Stack Engineering**.\n\nHe has led **3 core research projects** (*SmartVet*, *TrichoVision* using tiled YOLO26, and *Chest Pneumonia XAI*), engineered intelligent agentic systems like *CIRO* & *KISAN-Ai*, and is preparing **Fall 2027 MS research** in AI for Software Engineering.\n\nReach him directly at **${PROFILE_KB.email}**.`;
}

// Timeout helper so external fetch never hangs Edge function
function fetchWithTimeout(url: string, options: RequestInit, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timeoutId));
}

export async function POST(req: NextRequest) {
  let latestUserMsg = '';

  try {
    const body = await req.json().catch(() => ({}));
    const messages = Array.isArray(body?.messages) ? body.messages.slice(-8) : [];
    latestUserMsg = messages[messages.length - 1]?.content?.trim() || '';

    if (!latestUserMsg) {
      return NextResponse.json({ reply: 'Please ask a question about Zahir Ahmad.' }, { status: 200 });
    }

    // Check predefined curated answers first
    const predefinedHit = PREDEFINED_AGENT_PROMPTS.find(
      (p) => p.question.toLowerCase() === latestUserMsg.toLowerCase()
    );

    const systemPrompt = buildSystemPrompt(latestUserMsg);
    const contextBonus = predefinedHit
      ? `\nCURATED BASELINE ANSWER (ground truth to refine or adopt):\n${predefinedHit.instantAnswer}`
      : '';

    // 1. Try Groq (Llama-3.3-70b-versatile)
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const groqRes = await fetchWithTimeout(
          'https://api.groq.com/openai/v1/chat/completions',
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${groqKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: 'llama-3.3-70b-versatile',
              temperature: 0.25,
              max_tokens: 450,
              messages: [
                { role: 'system', content: systemPrompt + contextBonus },
                ...messages,
              ],
            }),
          },
          7000
        );

        if (groqRes.ok) {
          const data = await groqRes.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (reply) {
            return NextResponse.json({ reply, provider: 'groq-llama-3.3' });
          }
        }
      } catch {
        // Fall through to Gemini or deterministic
      }
    }

    // 2. Fallback to Google Gemini
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const geminiContents = messages.map((m: { role: string; content: string }) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        }));

        const geminiRes = await fetchWithTimeout(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt + contextBonus }] },
              contents: geminiContents,
              generationConfig: { temperature: 0.25, maxOutputTokens: 450 },
            }),
          },
          7000
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (reply) {
            return NextResponse.json({ reply, provider: 'gemini-2.5-flash' });
          }
        }
      } catch {
        // Fall through
      }
    }

    // 3. Fallback to curated answer or deterministic KB lookup
    if (predefinedHit) {
      return NextResponse.json({ reply: predefinedHit.instantAnswer, provider: 'kb-curated' });
    }

    return NextResponse.json({
      reply: deterministicFallback(latestUserMsg),
      provider: 'kb-deterministic',
    });
  } catch {
    return NextResponse.json({
      reply: deterministicFallback(latestUserMsg),
      provider: 'kb-safe-fallback',
    });
  }
}
