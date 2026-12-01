import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { links, isFilled } from '../profile.js';

export default function EmailPopover({ label = 'Correo', variant = 'soft' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const actionRef = useRef(null);
  const buttonRef = useRef(null);
  const popoverId = useId();
  const hasEmail = isFilled(links.email);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event) {
      if (!actionRef.current?.contains(event.target)) setIsOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyStatus('Correo copiado al portapapeles.');
    } catch {
      setCopyStatus('No se pudo copiar. Puedes seleccionar la dirección y copiarla manualmente.');
    }
  }

  if (!hasEmail) return null;

  return (
    <div className={`email-action${variant === 'sun' ? ' email-action-sun' : ''}`} ref={actionRef}>
      <button
        ref={buttonRef}
        className={`btn ${variant === 'sun' ? 'btn-sun' : 'btn-soft'}`}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onClick={() => {
          setCopyStatus('');
          setIsOpen((open) => !open);
        }}
      >
        <Icon name="mail" size={variant === 'sun' ? 18 : 17} />
        {label}
      </button>
      {isOpen && (
        <div className="email-popover" id={popoverId} role="dialog" aria-labelledby={`${popoverId}-title`}>
          <div className="email-popover-head">
            <h2 id={`${popoverId}-title`}>Contáctame por correo</h2>
            <button
              className="email-popover-close"
              type="button"
              aria-label="Cerrar"
              onClick={() => {
                setIsOpen(false);
                buttonRef.current?.focus();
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
          <a className="email-compose-link" href={`mailto:${links.email}`}>
            <Icon name="mail" size={17} />
            Abrir aplicación de correo
          </a>
        </div>
      )}
    </div>
  );
}
