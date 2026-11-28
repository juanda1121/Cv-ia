import Icon from './Icon.jsx';
import { profile, links, isFilled } from '../profile.js';

// Descargar CV + enlaces de contacto. Los botones sin enlace real no aparecen.
export default function Actions() {
  const contacts = [
    isFilled(links.email) && { label: 'Correo', href: `mailto:${links.email}`, icon: 'mail', external: false },
    isFilled(links.linkedin) && { label: 'LinkedIn', href: links.linkedin, icon: 'linkedin', external: true },
    isFilled(links.github) && { label: 'GitHub', href: links.github, icon: 'github', external: true },
  ].filter(Boolean);

  return (
    <section className="actions area-actions" aria-label="Descargar CV y contacto">
      <a className="btn btn-primary btn-block" href={profile.cvFile} download={profile.cvFileName}>
        <Icon name="download" size={18} />
        Descargar CV (PDF)
      </a>
      {contacts.length > 0 && (
        <div className="btn-row">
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
