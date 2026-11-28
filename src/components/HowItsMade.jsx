import Icon from './Icon.jsx';
import { howItsMade, links, isFilled } from '../profile.js';

export default function HowItsMade() {
  return (
    <section className="card how area-how" aria-labelledby="how-title">
      <h2 id="how-title" className="section-title">
        Cómo está hecha esta web
      </h2>
      <ol className="steps">
        {howItsMade.map((s, i) => (
          <li className="step" key={s.title}>
            <span className="step-num">{i + 1}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {isFilled(links.repo) && (
        <a className="btn btn-soft btn-block" href={links.repo} target="_blank" rel="noopener noreferrer">
          <Icon name="code" size={17} />
          Ver el código en GitHub
        </a>
      )}
    </section>
  );
}
