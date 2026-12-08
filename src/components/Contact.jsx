import Icon from './Icon.jsx';
import EmailPopover from './EmailPopover.jsx';
import { contact, links, profile, isFilled } from '../profile.js';

export default function Contact() {
  const hasEmail = isFilled(links.email);

  return (
    <section className="contact area-contact" aria-labelledby="contact-title">
      <div className="contact-text">
        <h2 id="contact-title">{contact.title}</h2>
        <p>{contact.text}</p>
        {hasEmail && (
          <>
            <p className="contact-detail contact-email-label">Contáctame al correo</p>
            <p className="contact-detail contact-detail-with-icon">
              <Icon name="mail" size={16} />
              <span>{links.email}</span>
            </p>
          </>
        )}
        {isFilled(profile.location) && (
          <p className="contact-detail contact-detail-with-icon">
            <Icon name="pin" size={16} />
            <span>{profile.location}</span>
          </p>
        )}
      </div>
      {hasEmail && (
        <div className="contact-mail-art">
          <EmailPopover variant="sun" iconOnly />
        </div>
      )}
    </section>
  );
}
