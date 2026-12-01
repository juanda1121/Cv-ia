import { profile, links, experience, education, skillGroups, aiNotes } from '../src/profile.js';

function clean(value) {
  const text = String(value ?? '').trim();
  return text && !text.includes('[') ? text : '';
}

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .trim();
}

function mentions(question, words) {
  return words.some((word) => question.includes(word));
}

function noteSection(title) {
  const block = aiNotes
    .split(/\n\s*\n/)
    .find((part) => part.trim().toLocaleUpperCase('es').startsWith(`${title}:`));
  return block ? block.slice(block.indexOf(':') + 1).trim() : '';
}

function formatRecords(records) {
  return records
    .map((record) => {
      const title = clean(record.title);
      const organization = clean(record.org);
      const period = clean(record.period);
      const description = clean(record.description);
      const heading = [title, organization && `en ${organization}`, period && `(${period})`]
        .filter(Boolean)
        .join(' ');
      return [heading, description].filter(Boolean).join('. ');
    })
    .filter(Boolean);
}

function answerForLink(label, value) {
  const link = clean(value);
  return link ? `${label}: ${link}` : `El CV no incluye un enlace de ${label}.`;
}

const TOPICS = [
  {
    words: ['experiencia', 'trayectoria', 'empleo', 'laboral', 'trabajado', 'trabajos anteriores'],
    answer() {
      const records = formatRecords(experience);
      return records.length
        ? `Experiencia: ${records.join(' ')}`
        : 'El CV no incluye información de experiencia laboral.';
    },
  },
  {
    words: ['estudio', 'formacion', 'educacion', 'academ', 'carrera', 'titulo', 'sena'],
    answer() {
      const records = formatRecords(education);
      return records.length
        ? `Formación: ${records.join(' ')}`
        : 'El CV no incluye información de formación.';
    },
  },
  {
    words: ['tecnologia', 'tecnologias', 'habilidad', 'conoc', 'framework', 'lenguaje', 'herramient', 'stack', 'manejas', 'dominas', 'sabes hacer', 'programar'],
    answer() {
      const groups = skillGroups
        .map((group) => {
          const title = clean(group.title);
          const items = (group.items || []).map(clean).filter(Boolean);
          return title && items.length ? `${title}: ${items.join(', ')}` : '';
        })
        .filter(Boolean);
      return groups.length
        ? `Conocimientos y tecnologías: ${groups.join('; ')}.`
        : 'El CV no incluye una lista de tecnologías o habilidades.';
    },
  },
  {
    words: ['contratar', 'elegir', 'fortaleza', 'cualidad', 'por que deberian', 'por que elegir'],
    answer() {
      const reason = clean(noteSection('POR QUÉ CONTRATARME'));
      return reason
        ? `${profile.firstName}: ${reason}`
        : 'El CV no incluye información sobre sus fortalezas.';
    },
  },
  {
    words: ['idioma', 'ingles', 'espanol'],
    answer() {
      const languages = clean(noteSection('IDIOMAS'));
      return languages
        ? `Idiomas: ${languages}`
        : 'El CV no incluye información sobre idiomas.';
    },
  },
  {
    words: ['disponibilidad', 'disponible', 'cuando puede', 'incorporarse', 'iniciar', 'empezar'],
    answer() {
      const availability = clean(profile.availability);
      return availability
        ? `Disponibilidad: ${availability}.`
        : 'El CV no especifica su disponibilidad.';
    },
  },
  {
    words: ['ubicacion', 'ciudad', 'donde vive', 'donde reside', 'reside', 'vive'],
    answer() {
      const location = clean(profile.location);
      return location
        ? `Ubicación: ${location}.`
        : 'El CV no especifica su ubicación.';
    },
  },
  {
    words: ['correo', 'email'],
    answer() {
      return answerForLink('Correo', links.email);
    },
  },
  {
    words: ['linkedin'],
    answer() {
      return answerForLink('LinkedIn', links.linkedin);
    },
  },
  {
    words: ['github'],
    answer() {
      return answerForLink('GitHub', links.github);
    },
  },
  {
    words: ['contacto', 'contactar', 'escribir'],
    answer() {
      const contacts = [
        links.email && answerForLink('Correo', links.email),
        links.linkedin && answerForLink('LinkedIn', links.linkedin),
        links.github && answerForLink('GitHub', links.github),
      ]
        .map(clean)
        .filter(Boolean);
      return contacts.length
        ? `Puedes contactar a ${profile.firstName} por estos medios: ${contacts.join(' | ')}.`
        : 'El CV no incluye datos de contacto.';
    },
  },
  {
    words: ['proyecto', 'portafolio', 'repositorio'],
    answer() {
      const github = clean(links.github);
      return github
        ? `Puedes revisar sus proyectos en GitHub: ${github}. El CV no detalla los nombres de proyectos específicos.`
        : 'El CV no incluye información detallada sobre proyectos.';
    },
  },
  {
    words: ['perfil', 'quien es', 'quien eres', 'rol', 'cargo', 'profesion', 'presentate', 'nombre', 'desarrollador'],
    answer() {
      const role = clean(profile.role);
      const summary = clean(profile.summary);
      const details = [role && `${profile.firstName} es ${role}`, summary].filter(Boolean);
      return details.length
        ? `${details.join('. ')}.`
        : 'El CV no incluye un resumen del perfil.';
    },
  },
];

export function answerFromCV(question) {
  const normalized = normalize(question);
  const answers = TOPICS.filter((topic) => mentions(normalized, topic.words))
    .map((topic) => topic.answer())
    .filter(Boolean);

  if (answers.length) return answers.join('\n\n');

  if (mentions(normalized, ['hola', 'buenas', 'saludos'])) {
    return `Hola. Puedo responder preguntas sobre el perfil, experiencia, estudios, habilidades, proyectos, disponibilidad, ubicación o contacto de ${profile.firstName}.`;
  }

  return 'No encontré ese tema en la hoja de vida. Puedes preguntar por su perfil, experiencia, estudios, tecnologías, proyectos, disponibilidad, ubicación o contacto.';
}
