import { useEffect, useRef, useState } from 'react';
import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import { profile, suggestions } from '../profile.js';

// Ruta relativa: funciona igual con "vercel dev" en tu computador y en Vercel.
const API_URL = '/api/chat';

const GREETING = {
  role: 'assistant',
  content: `Hola, soy la IA de ${profile.firstName}. Pregúntame por su experiencia, estudios, proyectos o tecnologías y te respondo con la información de su hoja de vida.`,
};

export default function Chat() {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);
  const sendRef = useRef(null);

  // Mantiene el chat al final sin mover toda la página.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      // El saludo inicial es solo de la interfaz, no se envía a la IA.
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json().catch(() => ({}));
      const reply = data.reply || 'No pude responder en este momento. Inténtalo de nuevo.';
      setMessages([...next, { role: 'assistant', content: reply }]);
    } catch {
      setMessages([
        ...next,
        { role: 'assistant', content: 'No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.' },
      ]);
    } finally {
      setLoading(false);
    }
  }
  sendRef.current = send;

  // Las tarjetas del resumen envían preguntas al chat con este evento.
  useEffect(() => {
    function onAsk(e) {
      if (window.matchMedia('(max-width: 899px)').matches) {
        document.getElementById('chat')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      sendRef.current?.(e.detail);
    }
    window.addEventListener('cv:ask', onAsk);
    return () => window.removeEventListener('cv:ask', onAsk);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    send();
  }

  return (
    <section className="chat area-chat" id="chat" aria-labelledby="chat-title">
      <div className="chat-head">
        <Avatar size="sm" />
        <div>
          <h2 id="chat-title">Pregúntale a la IA de {profile.firstName}</h2>
          <p className="chat-sub">
            <span className="dot" />
            Responde solo con su hoja de vida
          </p>
        </div>
      </div>

      <div className="chat-body">
        <div className="messages" ref={listRef} role="log" aria-live="polite">
          {messages.map((m, i) =>
            m.role === 'assistant' ? (
              <div className="msg msg-ai" key={i}>
                <Avatar size="xs" />
                <div className="bubble">{m.content}</div>
              </div>
            ) : (
              <div className="msg msg-user" key={i}>
                <div className="bubble">{m.content}</div>
              </div>
            )
          )}
          {loading && (
            <div className="msg msg-ai">
              <Avatar size="xs" />
              <div className="bubble typing" aria-label="Escribiendo">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <div className="suggestions">
          {suggestions.map((s) => (
            <button type="button" key={s} onClick={() => send(s)} disabled={loading}>
              {s}
            </button>
          ))}
        </div>

        <form className="composer" onSubmit={handleSubmit}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta..."
            maxLength={500}
            aria-label="Tu pregunta"
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
            <Icon name="send" size={16} />
            Enviar
          </button>
        </form>

        <details className="ai-note">
          <summary>Las respuestas las genera una IA</summary>
          <p>
            Responde únicamente con la información de la hoja de vida de {profile.firstName}. Si no
            tiene un dato, te lo dirá. Puede equivocarse: para confirmar algo importante, escríbele
            directamente.
          </p>
        </details>
      </div>
    </section>
  );
}
