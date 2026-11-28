import Icon from './Icon.jsx';
import {
  experience,
  projects,
  education,
  skillGroups,
  techQuestion,
  isFilled,
} from '../profile.js';

// Texto de relleno [entre corchetes] se ve en gris cursiva.
const ph = (value) => (isFilled(value) ? '' : 'ph');

// Envía una pregunta al chat (Chat.jsx escucha este evento).
function ask(question) {
  window.dispatchEvent(new CustomEvent('cv:ask', { detail: question }));
}

function AskButton({ question }) {
  return (
    <button type="button" className="ask" onClick={() => ask(question)}>
      {question}
      <Icon name="arrow" size={15} />
    </button>
  );
}

function Item({ icon, label, title, meta, description, tags, question, link }) {
  return (
    <article className="card item">
      <p className="item-label">
        <span className="item-icon">
          <Icon name={icon} size={16} />
        </span>
        {label}
      </p>
      <h3 className={ph(title)}>{title}</h3>
      {meta && <p className={`meta ${ph(meta)}`}>{meta}</p>}
      {description && <p className={`desc ${ph(description)}`}>{description}</p>}
      {tags && tags.length > 0 && (
        <ul className="tags">
          {tags.map((t) => (
            <li className="tag" key={t}>
              {t}
            </li>
          ))}
        </ul>
      )}
      <div className="item-actions">
        {question && <AskButton question={question} />}
        {isFilled(link) && (
          <a className="ext" href={link} target="_blank" rel="noopener noreferrer">
            Ver proyecto
          </a>
        )}
      </div>
    </article>
  );
}

export default function Summary() {
  return (
    <section className="summary-section area-summary" aria-labelledby="summary-title">
      <h2 id="summary-title" className="section-title">
        Resumen de mi perfil
      </h2>
      <div className="stack">
        {experience.map((e) => (
          <Item
            key={e.title + e.org}
            icon="briefcase"
            label="Experiencia"
            title={e.title}
            meta={`${e.org}, ${e.period}`}
            description={e.description}
            question={e.question}
          />
        ))}
        {projects.map((p) => (
          <Item
            key={p.title}
            icon="folder"
            label="Proyectos"
            title={p.title}
            description={p.description}
            tags={p.tags}
            question={p.question}
            link={p.link}
          />
        ))}
        {education.map((e) => (
          <Item
            key={e.title}
            icon="education"
            label="Formación"
            title={e.title}
            meta={`${e.org}, ${e.period}`}
            description={e.description}
            question={e.question}
          />
        ))}

        <article className="card item">
          <p className="item-label">
            <span className="item-icon">
              <Icon name="layers" size={16} />
            </span>
            Tecnologías
          </p>
          {skillGroups.map((g) => (
            <div className="tech-group" key={g.title}>
              <h3>{g.title}</h3>
              <ul className="tags">
                {g.items.map((t) => (
                  <li className="tag" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="item-actions">
            <AskButton question={techQuestion} />
          </div>
        </article>
      </div>
    </section>
  );
}
