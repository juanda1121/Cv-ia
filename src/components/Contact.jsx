import Icon from './Icon.jsx';
import { contact, links, profile, isFilled } from '../profile.js';

export default function Contact() {
  const hasEmail = isFilled(links.email);

  return (
    <section className="contact area-contact" aria-labelledby="contact-title">
      <div className="contact-text">
        <h2 id="contact-title">{contact.title}</h2>
        <p>{contact.text}</p>
        {hasEmail && <p className="contact-detail">{links.email}</p>}
        {isFilled(profile.location) && <p className="contact-detail">{profile.location}</p>}
      </div>
      {hasEmail && (
        <a className="btn btn-sun" href={`mailto:${links.email}`}>
          <Icon name="mail" size={18} />
          Enviar un correo
        </a>
      )}
    </section>
  );
}
