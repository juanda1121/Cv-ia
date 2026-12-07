import assert from 'node:assert/strict';
import test from 'node:test';
import { askGemini } from './providers.js';
import { readCVText } from './pdf.js';

test('extracts readable text from the CV PDF', async () => {
  const cvText = await readCVText();
  assert.ok(cvText.length > 100);
});

test('sends extracted CV text and conversation to Gemini without exposing the key in the URL', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.GEMINI_API_KEY;
  const originalModel = process.env.GEMINI_MODEL;
  let request;

  process.env.GEMINI_API_KEY = 'test-secret';
  delete process.env.GEMINI_MODEL;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return {
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: '**Respuesta** basada en el PDF.' }] } }],
      }),
    };
  };

  try {
    const reply = await askGemini(
      [
        { role: 'user', content: '¿Qué estudió?' },
        { role: 'assistant', content: 'Puedo ayudarte con el CV.' },
        { role: 'user', content: '¿Qué experiencia tiene?' },
      ],
      'Experiencia: Desarrollador de software.'
    );

    const body = JSON.parse(request.options.body);
    assert.equal(reply, 'Respuesta basada en el PDF.');
    assert.match(request.url, /models\/gemini-2\.5-flash:generateContent$/);
    assert.equal(request.options.headers['x-goog-api-key'], 'test-secret');
    assert.equal(request.url.includes('test-secret'), false);
    assert.equal(body.contents[0].parts.length, 1);
    assert.equal(body.contents[2].parts[0].text, '¿Qué experiencia tiene?');
    assert.match(body.systemInstruction.parts[0].text, /Experiencia: Desarrollador de software\./);
    assert.equal(body.generationConfig.maxOutputTokens, 350);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
    if (originalModel === undefined) delete process.env.GEMINI_MODEL;
    else process.env.GEMINI_MODEL = originalModel;
  }
});
