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
  name: 'Juan David Alzate Serna',
  firstName: 'Juan',
  initials: 'JD', // se muestra mientras no pongas tu foto
  role: '',
  availability: 'Disponible de inmediato', // Disponibilidad
  location: 'Santa rosa de Cabal, Risaralda, Colombia', // Lugar donde recide
  summary:
    'Tecnólogo en Análisis y Desarrollo de Software. Construyo aplicaciones web con React, Node.js y Express.',
  photo: '/foto.jpg', // archivo en la carpeta public
  cvFile: '/cv-juanda.pdf', // archivo en la carpeta public
  cvFileName: 'CV-Juanda.pdf', // nombre con el que se descarga
};

export const links = {
  email: 'juandaalzate11@gmail.com', // tu correo electrónico
  linkedin: '[enlace de tu LinkedIn]', // link de tu perfil de LinkedIn
  github: 'https://github.com/juanda1121', // link de tu perfil de GitHub
};

// Preguntas rápidas que aparecen debajo del chat.
export const suggestions = [
  '¿Qué experiencia tienes?',
  '¿Por qué deberíamos contratarte?',
  '¿Qué proyectos has desarrollado?',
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

export const projects = [
  {
    title: 'CV interactivo con IA',
    description:
      'Esta misma web: un chat que responde preguntas sobre mi hoja de vida usando solo mi información. Con respaldo automático entre Claude, Gemini y Grok.',
    tags: ['React', 'Vite', 'Node.js', 'Vercel'],
    link: '',
    question: '¿Cómo funciona esta web?',
  },
  {
    title: '[Nombre de otro proyecto]',
    description: '[Qué hace, con qué tecnologías lo hiciste y cuál fue tu parte.]',
    tags: [],
    link: '[enlace al proyecto o al repositorio]',
    question: '¿Qué hace este proyecto?',
  },
];

export const education = [
  {
    title: 'Tecnólogo en Análisis y Desarrollo de Software',
    org: '[Institución]',
    period: '[Años]',
    description: '[En qué te enfocaste o qué aprendiste.]',
    question: '¿Qué aprendiste en tu formación?',
  },
];

// Borra lo que no manejes y agrega lo que sí.
export const skillGroups = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express'] },
  { title: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Vercel'] },
  { title: 'Inteligencia artificial', items: ['API de Claude', 'API de Gemini', 'API de Grok'] },
];
export const techQuestion = '¿Cuáles usas más?';

// Sección "Cómo está hecha esta web". Ya está escrita para este proyecto.
export const howItsMade = [
  {
    title: 'Hecha con React y Vite',
    text: 'La página es una app de React. Las tarjetas y los botones salen de un solo archivo de datos, así que cambiar mi información no exige tocar el diseño.',
  },
  {
    title: 'Cómo responde el chat',
    text: 'Una función en Vercel recibe tu pregunta, le agrega mi hoja de vida y se la envía a una IA con la instrucción de responder solo con esa información.',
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
[Tus fortalezas reales: cómo aprendes, cómo resuelves problemas, cómo trabajas en equipo.]

IDIOMAS:
- Español: nativo
- Inglés: [nivel]

OTROS DATOS:
- [Cualquier cosa que quieras que la IA pueda contestar.]
`;
