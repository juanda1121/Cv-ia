import { SYSTEM_PROMPT } from './cv.js';

// Cada IA tiene un tiempo maximo de espera. Si se pasa, se intenta con la siguiente.
const TIMEOUT_MS = 9000;

async function postJson(url, headers, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    throw new Error(`HTTP ${res.status}: ${detail}`);
  }
  return res.json();
}

// ---------- Claude (Anthropic) ----------
async function askClaude(messages) {
  const data = await postJson(
    'https://api.anthropic.com/v1/messages',
    {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    {
      model: process.env.CLAUDE_MODEL || 'claude-haiku-5-5',
      max_tokens: 600,
      system: SYSTEM_PROMPT,
      messages,
    }
  );
  const text = data.content?.find((b) => b.type === 'text')?.text;
  if (!text) throw new Error('Respuesta vacía');
  return text;
}

// ---------- Gemini (Google) ----------
async function askGemini(messages) {
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const data = await postJson(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    { 'x-goog-api-key': process.env.GEMINI_API_KEY },
    {
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      generationConfig: { maxOutputTokens: 1500 },
    }
  );
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('');
  if (!text) throw new Error('Respuesta vacía');
  return text;
}

// ---------- Grok (xAI) ----------
async function askGrok(messages) {
  const data = await postJson(
    'https://api.x.ai/v1/chat/completions',
    { authorization: `Bearer ${process.env.XAI_API_KEY}` },
    {
      model: process.env.XAI_MODEL || 'grok-4.7',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    }
  );
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Respuesta vacía');
  return text;
}

// El orden de esta lista es el orden de prioridad.
// Las IAs sin clave en las variables de entorno se saltan solas.
const PROVIDERS = [
  { name: 'claude', fn: askClaude, key: 'ANTHROPIC_API_KEY' },
  { name: 'gemini', fn: askGemini, key: 'GEMINI_API_KEY' },
  { name: 'grok', fn: askGrok, key: 'XAI_API_KEY' },
];

export async function askWithFallback(messages) {
  for (const p of PROVIDERS) {
    if (!process.env[p.key]) continue;
    try {
      const reply = await p.fn(messages);
      return { reply, provider: p.name };
    } catch (err) {
      // Esto aparece en los Logs de Vercel (o en tu terminal con vercel dev)
      console.error(`[${p.name}] falló: ${err.message}`);
    }
  }
  throw new Error('Ninguna IA disponible');
}
