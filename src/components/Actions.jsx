import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { profile, links, isFilled } from '../profile.js';

// Descargar CV + enlaces de contacto. Los botones sin enlace real no aparecen.
export default function Actions() {
  const [emailOpen, setEmailOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const emailActionRef = useRef(null);
  const emailButtonRef = useRef(null);
  const hasEmail = isFilled(links.email);

  const contacts = [
    isFilled(links.linkedin) && { label: 'LinkedIn', href: links.linkedin, icon: 'linkedin', external: true },
    isFilled(links.github) && { label: 'GitHub', href: links.github, icon: 'github', external: true },
  ].filter(Boolean);

  useEffect(() => {
    if (!emailOpen) return undefined;

    function handlePointerDown(event) {
      if (!emailActionRef.current?.contains(event.target)) setEmailOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setEmailOpen(false);
        emailButtonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [emailOpen]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyStatus('Correo copiado al portapapeles.');
    } catch {
      setCopyStatus('No se pudo copiar. Puedes seleccionar la dirección y copiarla manualmente.');
    }
  }

  return (
    <section className="actions area-actions" aria-label="Descargar CV y contacto">
      <a className="btn btn-primary btn-block" href={profile.cvFile} download={profile.cvFileName}>
        <Icon name="download" size={18} />
        Descargar CV (PDF)
      </a>
      {(hasEmail || contacts.length > 0) && (
        <div className="btn-row">
          {hasEmail && (
            <div className="email-action" ref={emailActionRef}>
              <button
                ref={emailButtonRef}
                className="btn btn-soft"
                type="button"
                aria-haspopup="dialog"
                aria-expanded={emailOpen}
                aria-controls="email-popover"
                onClick={() => {
                  setCopyStatus('');
                  setEmailOpen((open) => !open);
                }}
              >
                <Icon name="mail" size={17} />
                Correo
              </button>
              {emailOpen && (
                <div className="email-popover" id="email-popover" role="dialog" aria-labelledby="email-popover-title">
                  <div className="email-popover-head">
                    <h2 id="email-popover-title">Contáctame por correo</h2>
                    <button
                      className="email-popover-close"
                      type="button"
                      aria-label="Cerrar"
                      onClick={() => {
                        setEmailOpen(false);
                        emailButtonRef.current?.focus();
                      }}
                    >
                      ×
                    </button>
                  </div>
                  <p className="email-address">{links.email}</p>
                  <button className="btn btn-primary email-copy-button" type="button" onClick={copyEmail}>
                    <Icon name="copy" size={17} />
                    Copiar correo
                  </button>
                  <p className="email-copy-status" aria-live="polite">{copyStatus}</p>
                </div>
              )}
            </div>
          )}
          {contacts.map((c) => (
            <a
              key={c.label}
              className="btn btn-soft"
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon name={c.icon} size={17} />
              {c.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
