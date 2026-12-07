import { askGemini } from '../lib/providers.js';
import { readCVText } from '../lib/pdf.js';

// Límite sencillo por IP: 12 preguntas por minuto.
// En Vercel cada instancia lleva su propia cuenta, así que es una protección básica,
// no absoluta.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;
const hits = new Map();

function tooManyRequests(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

function readBody(req) {
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body || {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ reply: 'Método no permitido.' });
  }

  const ip = String(req.headers['x-forwarded-for'] || 'local').split(',')[0].trim();
  if (tooManyRequests(ip)) {
    return res.status(429).json({ reply: 'Estás preguntando muy rápido. Espera un momento e inténtalo de nuevo.' });
  }

  const { messages } = readBody(req);
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ reply: 'No recibí ninguna pregunta.' });
  }

  // Solo los últimos 6 mensajes, con roles válidos y texto recortado (controla costos).
  const recent = messages.slice(-6).map((m) => ({
    role: m?.role === 'assistant' ? 'assistant' : 'user',
    content: String(m?.content ?? '').slice(0, 700),
  }));

  // La conversación debe empezar y terminar con un mensaje del usuario.
  while (recent.length && recent[0].role === 'assistant') recent.shift();
  if (!recent.length || recent[recent.length - 1].role !== 'user') {
    return res.status(400).json({ reply: 'No recibí ninguna pregunta.' });
  }

  const question = recent[recent.length - 1].content;
  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({
      reply: 'El chat no está configurado todavía. Agrega GEMINI_API_KEY en las variables de entorno del servidor.',
    });
  }

  try {
    const cvText = await readCVText();
    const reply = await askGemini(recent, cvText);
    return res.status(200).json({ reply, provider: 'gemini' });
  } catch (error) {
    console.error(`[chat] No se pudo consultar Gemini: ${error.message}`);
    if (error?.name === 'TimeoutError' || /timeout|aborted/i.test(error?.message || '')) {
      return res.status(504).json({
        reply: 'Gemini está tardando más de lo esperado. Inténtalo de nuevo en unos segundos.',
      });
    }
    return res.status(502).json({
      reply: 'No pude consultar Gemini en este momento. Revisa la clave, el modelo y la cuota de la API e inténtalo de nuevo.',
    });
  }
}
