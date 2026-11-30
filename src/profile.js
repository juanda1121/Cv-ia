// =====================================================================
//  EDITA SOLO ESTE ARCHIVO. Es la ÚNICA fuente de tus datos:
//   - la página lo muestra (encabezado, tarjetas, botones)
//   - la IA lo lee (lib/cv.js arma el CV que ella conoce a partir de aquí)
//  Así la página y la IA nunca se contradicen.
//
//  Reglas:
//   - Lo que esté entre [corchetes] es relleno: reemplázalo con datos reales.
//     Si lo dejas, la página lo muestra en gris cursiva y la IA dirá
//     que no tiene ese dato.
//   - Enlaces entre [corchetes] (correo, LinkedIn, GitHub): el botón no aparece
//     hasta que pongas el enlace real.
//   - No inventes nada: lo que escribas aquí se lo dirá la IA a los reclutadores.
// =====================================================================

// Devuelve false si el valor está vacío o todavía tiene [corchetes] de relleno.
export const isFilled = (value) => Boolean(value) && !String(value).includes('[');

export const profile = {
  name: 'Juan David ',
firstName: 'Alzate Serna', // tu nombre completo
  initials: 'JD', // se muestra mientras no pongas tu foto
  role: 'Desarrollador de software', // tu rol profesional
  availability: 'Disponible de inmediato', // Disponibilidad
  location: 'Santa rosa de Cabal, Risaralda, Colombia', // Lugar donde recide
  summary:
    'Tecnólogo en Análisis y Desarrollo de Software. Construyo aplicaciones web con React, Node.js y otras tecnologias.',
  photo: '/foto.jpg', // archivo en la carpeta public
  cvFile: '/cv-juanda.pdf', // archivo en la carpeta public
  cvFileName: 'CV-Juanda.pdf', // nombre con el que se descarga
};

export const links = {
  email: 'juandaalzate11@gmail.com', // tu correo electrónico
  linkedin: 'https://www.linkedin.com/in/juan-david-alzate-serna-9a2576405/', // link de tu perfil de LinkedIn
  github: 'https://github.com/juanda1121', // link de tu perfil de GitHub
};

// Preguntas rápidas que aparecen debajo del chat.
export const suggestions = [
  '¿Qué experiencia tienes?',
  '¿Por qué deberíamos contratarte?',
  '¿Qué estudios tienes?',
  '¿Qué tecnologías manejas?',
];

// "question" es lo que se envía al chat cuando alguien pulsa el enlace de la tarjeta.
export const experience = [
  {
    title: 'Desarrollo de software',
  org: 'Comunicacion Claro S.A.S',
    period: 'Octubre 2025 - Abril 2026',
    description: '[Qué hiciste, con qué tecnologías y qué lograste.]',
    question: '¿Qué hiciste en esta experiencia?',
  },
];

export const education = [
  {
    title: 'Tecnólogo en Análisis y Desarrollo de Software',
    org: 'SENA',
    period: 'Enero 2024 - Abril 2026',
    description: 'Me enfoco mas en ser un desarrollador full stack, con conocimientos en desarrollo web y móvil, bases de datos y metodologías ágiles.',
    question: '¿Qué aprendiste en tu formación?', 
  },
];

// Borra lo que no manejes y agrega lo que sí.
export const skillGroups = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS', 'Boopstrap', 'Tailwind', 'UI/UX'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'Python basico', 'Php basico'] },
  { title: 'Herramientas', items: ['Git', 'GitHub', 'VS Code','Power Bi', 'Jira'] },
  { title: 'Bases de datos', items: ['Mongo DB', 'PostgreSQL'] },
  { title: 'Inteligencia artificial', items: ['Claude code', 'Gemini', 'Grok', 'Chat GPT'] },
];
export const techQuestion = '¿Cuáles usas más?';

// Sección "Cómo está hecha esta web". Ya está escrita para este proyecto.
export const howItsMade = [
  {
    title: 'Hecha con React y Node.js',
    text: 'La página es una app de React. Las tarjetas y los botones salen de un solo archivo de datos, así que cambiar mi información no exige tocar el diseño.',
  },
  {
    title: 'Cómo responde el chat',
    text: 'Una funcion con node.js manda una peticion a la apiKEY de cada proveedor de IA (Claude, Gemini y Grok) y devuelve la respuesta. Alli busca en mi información y arma la respuesta. ',
  },
  {
    title: 'Con respaldo',
    text: 'Si un proveedor de IA falla, el chat pasa al siguiente: Claude, Gemini y Grok. Las claves viven en el servidor y nunca llegan al navegador.',
  },
];

export const contact = {
  title: '¿Hablamos?',
  text: 'Escríbeme si tienes una vacante o un proyecto en mente.',
};

// Texto SOLO para la IA: no se muestra en la página.
// Úsalo para lo que quieras que la IA sepa y no esté en las tarjetas.
export const aiNotes = `
POR QUÉ CONTRATARME:
Por que soy una persona responsable, comprometida y con muchas ganas de aprender y crecer profesionalmente. Me gusta trabajar en equipo y aportar ideas para mejorar los proyectos en los que participo.

IDIOMAS:
- Español: nativo
- Inglés: Nivel intermedio (B1)

OTROS DATOS:
- Tengo diversos proyectos con diversas dificultades en mi repositorio de GitHub, los cuales me han permitido aprender y mejorar mis habilidades en el desarrollo de software.
- Me gusta el desarrollo de software y la inteligencia artificial, por lo que siempre estoy buscando aprender nuevas tecnologías y herramientas para mejorar mis habilidades y conocimientos en estas áreas.
- Me gustaria tener una oportunidad de trabajo en una empresa que me premita crecer profesionalmente y aportar mis conocimientos y habilidades en el desarrollo de software y la inteligencia artificial.
`;
