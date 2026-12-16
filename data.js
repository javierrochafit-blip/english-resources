/*
  Datos de la web. Para añadir, quitar o mover un recurso, edita esta lista.
  - course: id de un curso de COURSES (o "todos")
  - type: game | grammar | vocab | skills | speaking | project | slides | teacher
  - href: "r/<carpeta>/" para los recursos copiados en esta web,
          "s/<carpeta>/" para las presentaciones y "pdf/<archivo>.pdf" para las fichas
  - tags: palabras extra para el buscador y para las colecciones (p. ej. "halloween")
*/
window.COURSES = [
  { id: "1eso",  name: "1º ESO",  short: "1º", sub: "ESO",   blurb: "Starter Unit, My Spooky Family, My Dream Home y misiones de clase.", color: "sun" },
  { id: "2eso",  name: "2º ESO",  short: "2º", sub: "ESO",   blurb: "Fichas para recuperar la materia pendiente.", color: "mint" },
  { id: "3eso",  name: "3º ESO",  short: "3º", sub: "ESO",   blurb: "El curso de un vistazo, Entertain Us y Ghost Tour Guides.", color: "sky" },
  { id: "4eso",  name: "4º ESO",  short: "4º", sub: "ESO",   blurb: "It's all about me: present perfect, futuros, personalidad y repasos de examen.", color: "berry" },
  { id: "4div",  name: "4º Diversificación", short: "4º", sub: "DIVER", blurb: "Jobs, there is / there are, tiempo libre y direcciones.", color: "tangerine" },
  { id: "smr",   name: "FP · SMR", short: "FP", sub: "SMR", blurb: "English for ICT: The Computer Engineer y Seacrest Computers.", color: "teal" },
  { id: "todos", name: "Para todos", short: "+", sub: "ALL", blurb: "Juegos que sirven para cualquier curso.", color: "lime" }
];

window.TYPES = {
  game:     "Juego",
  grammar:  "Gramática",
  vocab:    "Vocabulario",
  skills:   "Listening & Reading",
  speaking: "Speaking",
  project:  "Proyecto",
  slides:   "Presentación",
  teacher:  "Para el profesor"
};

window.COLLECTIONS = [
  { tag: "halloween", name: "Halloween & Dark Tourism", blurb: "Escape room, proyecto de película de terror, ghost tours y más.", color: "night" },
  { tag: "navidad",   name: "Christmas", blurb: "Escape rooms y juegos para el último día antes de las vacaciones.", color: "teal" },
  { tag: "examen",    name: "Repasos de examen", blurb: "Juegos de repaso y escape rooms para cerrar cada unidad.", color: "berry" }
];

window.RESOURCES = [
  // 1º ESO
  { title: "AURA LEVEL-UP", course: "1eso", unit: "Starter Unit", type: "game", href: "r/aura-level-up/", desc: "11 estaciones, una por cada parte de la Starter Unit. Solos o en parejas.", tags: "examen" },
  { title: "AURA BATTLE", course: "1eso", unit: "Starter Unit", type: "game", href: "r/aura-battle/", desc: "Equipo A contra equipo B: cada respuesta en inglés da o quita aura.", tags: "examen" },
  { title: "Starter Unit Challenge", course: "1eso", unit: "Starter Unit", type: "game", href: "r/starter-unit-challenge/", desc: "Reto de repaso de toda la Starter Unit.", tags: "examen" },
  { title: "Starter Unit · Práctica interactiva", course: "1eso", unit: "Starter Unit", type: "vocab", href: "r/starter-unit-practica-interactiva/", desc: "Ejercicios con corrección al momento." },
  { title: "Starter Unit · Practice", course: "1eso", unit: "Starter Unit", type: "vocab", href: "r/starter-unit-practice/", desc: "Práctica para 1º ESO B y C." },
  { title: "Starter Unit · Ficha guiada", course: "1eso", unit: "Starter Unit", type: "vocab", href: "pdf/starter-unit-ficha-guiada.pdf", desc: "Ficha paso a paso para el cuaderno.", pdf: true },
  { title: "Classroom Missions", course: "1eso", unit: "Starter Unit", type: "game", href: "r/classroom-missions/", desc: "Misiones de clase para practicar el inglés del aula." },
  { title: "English Fan Zone", course: "1eso", unit: "Starter Unit", type: "grammar", href: "pdf/english-fan-zone-1eso.pdf", desc: "8 fichas temáticas: días, números, colores, who/whose, this/that…", pdf: true },
  { title: "Room Raid Live", course: "1eso", unit: "Unit 2 · My place", type: "game", href: "r/room-raid-live/", desc: "Concurso por equipos: be, there is / there are y la casa.", tags: "examen" },
  { title: "Who, When & Whose", course: "1eso", unit: "Question words", type: "grammar", href: "r/who-when-whose/", desc: "Une cada pregunta con su respuesta: who, when, whose, how many…" },

  // 2º ESO
  { title: "Fichas de recuperación", course: "2eso", unit: "Units 1–6", type: "vocab", href: "r/fichas-recuperacion-2eso/", desc: "Fichas autocorregibles para recuperar inglés de 2º ESO." },

  // 3º ESO
  { title: "Our Year in English", course: "3eso", unit: "Todo el curso", type: "project", href: "r/our-year-in-english/", desc: "Mapa del curso: las 8 unidades, la gramática y los proyectos." },
  { title: "Verbs: -ing, to + infinitivo y Past Simple", course: "3eso", unit: "Unit 1 · Entertain Us", type: "grammar", href: "r/verbs-ing-infinitive-past-simple/", desc: "Explicación visual y rápida: cuándo usar -ing, cuándo to + infinitivo y primeros pasos con el past simple.", tags: "examen" },
  { title: "Entertain Us Arcade", course: "3eso", unit: "Unit 1 · Entertain Us", type: "game", href: "r/entertain-us-arcade/", desc: "Cine, series y música: gerund or infinitive y past simple." },

  // 4º ESO
  { title: "Exam Ready 2 · Full Unit Workout", course: "4eso", unit: "Repaso", type: "game", href: "r/exam-ready-2/", desc: "Entrenamiento completo de la unidad antes del examen.", tags: "examen" },
  { title: "Exam Ready! · Past Simple & Continuous", course: "4eso", unit: "Repaso", type: "grammar", href: "r/exam-ready-past-simple-continuous/", desc: "Repaso de past simple y past continuous con Friends, Secrets & Second Chances.", tags: "examen" },
  { title: "Friends, Secrets & Second Chances", course: "4eso", unit: "Starter", type: "skills", href: "r/friends-secrets-second-chances/", desc: "Historia interactiva para leer y practicar." },
  { title: "Present Perfect Studio", course: "4eso", unit: "Unit 1 · It's all about me", type: "grammar", href: "r/present-perfect-studio/", desc: "Forma, usos (ever, just, already, yet, for, since) y present perfect o past simple." },
  { title: "Present Perfect Studio (versión anterior)", course: "4eso", unit: "Unit 1 · It's all about me", type: "grammar", href: "r/present-perfect-studio-v1/", desc: "Primera versión del Present Perfect Studio." },
  { title: "Have You Ever…?", course: "4eso", unit: "Unit 1 · Grammar 1.5", type: "grammar", href: "r/have-you-ever/", desc: "Warm-up: hands up, notificaciones y rachas para descubrir la regla." },
  { title: "Personality Casting Call", course: "4eso", unit: "Unit 1 · It's all about me", type: "vocab", href: "r/personality-casting-call/", desc: "Elige el adjetivo de personalidad para personajes de series e influencers." },
  { title: "Spin and Speak", course: "4eso", unit: "Unit 1 · Personality", type: "speaking", href: "r/spin-and-speak/", desc: "Gira la máquina: adjetivo + reto, 30 segundos para hablar." },
  { title: "Verb + Preposition Squads", course: "4eso", unit: "Unit 1 · Vocabulary 1.4", type: "vocab", href: "r/verb-preposition-squads/", desc: "Care about, worry about, think about… y las trampas del español." },
  { title: "Future Quest", course: "4eso", unit: "Unit 1 · Futuros", type: "grammar", href: "r/future-quest/", desc: "Will, be going to, present continuous y present simple con XP y niveles." },
  { title: "Future Group Chat", course: "4eso", unit: "Unit 1 · Futuros", type: "grammar", href: "r/future-group-chat/", desc: "Los futuros dentro de un chat de grupo." },
  { title: "Past Simple & Continuous · Fan Zone", course: "4eso", unit: "Starter", type: "grammar", href: "pdf/past-simple-continuous-fan-zone.pdf", desc: "3 fichas: Match report, Before they were famous y Last night's stream.", pdf: true },
  { title: "Past Simple & Continuous · Fan Zone (versión 2)", course: "4eso", unit: "Starter", type: "grammar", href: "pdf/past-simple-continuous-fan-zone-2.pdf", desc: "3 fichas: The big final, Backstage y Epic streams.", pdf: true },
  { title: "Present Simple & Continuous · Fan Zone", course: "4eso", unit: "Starter", type: "grammar", href: "pdf/present-simple-continuous-fan-zone.pdf", desc: "3 fichas: El Clásico, Stars on stage y Live on stream.", pdf: true },

  // 4º Diversificación
  { title: "Jobs & Routines", course: "4div", unit: "Unit 1", type: "slides", href: "s/jobs-routines/", desc: "Presentación de la unidad: jobs, present simple vs continuous y prepositions.", deck: true },
  { title: "Jobs & Personal Info", course: "4div", unit: "Unit 1", type: "vocab", href: "r/jobs-personal-info/", desc: "Trabajos, información personal y there is / there are." },
  { title: "Midnight Escape", course: "4div", unit: "Unit 1 · Review", type: "game", href: "r/midnight-escape/", desc: "Escape room: sal de la mansión de un streamer abriendo 5 puertas.", tags: "examen" },
  { title: "Pop-Up Town", course: "4div", unit: "Unit 1", type: "game", href: "r/pop-up-town/", desc: "Trabajos y lugares de la ciudad con there is / there are." },
  { title: "Impostor on Board", course: "4div", unit: "Unit 1 · Jobs", type: "game", href: "r/impostor-on-board/", desc: "Descubre al impostor adivinando trabajos." },
  { title: "Duo Mission", course: "4div", unit: "Unit 2 · Free time", type: "speaking", href: "r/duo-mission/", desc: "Misiones por parejas: preguntad, responded y comparad." },
  { title: "Free-Time Lab", course: "4div", unit: "Unit 2 · Free time", type: "grammar", href: "r/free-time-lab/", desc: "Present simple y actividades de tiempo libre." },
  { title: "Now or Always", course: "4div", unit: "Unit 2", type: "game", href: "r/now-or-always/", desc: "Present simple o present continuous: ¿ahora o siempre?" },
  { title: "Street Signs Lab", course: "4div", unit: "Unit 2 · Directions", type: "vocab", href: "r/street-signs-lab/", desc: "Turn left, go straight, cross the street…" },
  { title: "Unit 2 Showdown", course: "4div", unit: "Unit 2 · Review", type: "game", href: "r/unit-2-showdown/", desc: "Concurso final de la unidad con podio.", tags: "examen" },

  { title: "Build your Ghost Tour", course: "4div", unit: "Halloween", type: "project", href: "s/build-your-ghost-tour/", desc: "Maqueta de un lugar oscuro (Edimburgo, París, Salem) y visita guiada.", deck: true, tags: "halloween" },
  { title: "Ghost Tour Guides", course: "3eso", unit: "Dark Tourism", type: "project", href: "s/ghost-tour-guides/", desc: "Crea tu dark tour: póster con QR y vídeo como guías.", deck: true, tags: "halloween" },
  { title: "Listening: The Rise of Dark Tourism", course: "4eso", unit: "Halloween", type: "skills", href: "pdf/listening-dark-tourism.pdf", desc: "Hoja del alumno con preguntas de listening.", pdf: true, tags: "halloween" },

  // FP SMR
  { title: "The Computer Engineer", course: "smr", unit: "Unit 1", type: "slides", href: "s/computer-engineer/", desc: "Vocabulario clave y 4 challenges por equipos.", deck: true },
  { title: "The Computer Engineer · Práctica guiada", course: "smr", unit: "Unit 1", type: "vocab", href: "r/computer-engineer-practica/", desc: "Vocabulario, there is / there are e imperativos." },
  { title: "Computer Engineering · Readings", course: "smr", unit: "Unit 1", type: "skills", href: "r/computer-engineering-readings/", desc: "Dos lecturas con preguntas de comprensión." },
  { title: "Bill Gates · Listening", course: "smr", unit: "Unit 1", type: "skills", href: "r/bill-gates-listening/", desc: "Vídeo y 10 preguntas tipo test." },
  { title: "Unit 2 Vocabulary", course: "smr", unit: "Unit 2 · Types of computers", type: "vocab", href: "r/unit-2-vocabulary-ficha/", desc: "Ficha autocorregible: laptop, server, supercomputer…" },
  { title: "Listening · At the computer shop", course: "smr", unit: "Unit 2 · Seacrest Computers", type: "skills", href: "r/listening-computer-shop/", desc: "Diálogo en la tienda de Seacrest Computers (3 escuchas) con 13 preguntas autocorregibles." },
  { title: "Seacrest Survey Lab", course: "smr", unit: "Unit 2 · Seacrest Computers", type: "skills", href: "r/seacrest-survey-lab/", desc: "Escribe tu primera encuesta de cliente." },
  { title: "Seacrest Showdown", course: "smr", unit: "Unit 2 · Review", type: "game", href: "r/seacrest-showdown/", desc: "Concurso estilo Windows 95 sobre tipos de ordenadores.", tags: "examen" },
  { title: "Server Room Warm-up", course: "smr", unit: "Units 1 y 2", type: "game", href: "r/server-room-warm-up/", desc: "Ruleta de alumnos con preguntas rápidas." },
  { title: "Operation Christmas Bonus", course: "smr", unit: "Christmas", type: "game", href: "r/operation-christmas-bonus/", desc: "Escape room navideño: 11 candados para desbloquear la paga extra del servidor. Por parejas o tríos.", tags: "navidad" },
  { title: "Tech Buzzers", course: "smr", unit: "Units 1 y 2 · Final review", type: "game", href: "r/tech-buzzers/", desc: "Concurso de pulsadores por equipos para el repaso final.", tags: "examen" },

  // Para todos
  { title: "Best of Best", course: "todos", unit: "Comparatives & superlatives", type: "speaking", href: "r/best-of-best/", desc: "Torneo de duelos: ¿qué postre, app o serie es el mejor? Y explica por qué." },
  { title: "Verbos Irregulares Arcade", course: "todos", unit: "Irregular verbs", type: "game", href: "r/verbos-irregulares-arcade/", desc: "Cartas, escribir, elegir y parejas para memorizar los irregulares." },
  { title: "Mission Day Audios", course: "todos", unit: "Listening", type: "skills", href: "r/mission-day-audios/", desc: "Llamadas y mensajes de voz para el Mission Day." },
  { title: "Blackwood Manor Escape", course: "todos", unit: "Halloween", type: "game", href: "r/blackwood-manor-escape/", desc: "Escape room de Halloween: Samhain, Jack-o'-lantern, Frankenstein…", tags: "halloween" },
  { title: "Horror Movie Project", course: "4eso", unit: "Halloween", type: "project", href: "s/horror-movie-project/", desc: "Inventa tu película de terror: póster, reseña y tráiler.", deck: true, tags: "halloween" },
  { title: "My Spooky Family", course: "1eso", unit: "Halloween", type: "project", href: "s/my-spooky-family/", desc: "Presenta a tu familia monstruosa: family, looks y personality.", deck: true, tags: "halloween" },
  { title: "Halloween Candy Tasting", course: "todos", unit: "Halloween", type: "vocab", href: "pdf/halloween-candy-tasting.pdf", desc: "Ficha para puntuar chuches americanas: look, smell, texture, taste.", pdf: true, tags: "halloween" },
  { title: "My Dream Home Project", course: "1eso", unit: "Unit 2 · My place", type: "project", href: "s/my-dream-home/", desc: "Escribe, crea en Canva y presenta la casa de tus sueños.", deck: true },

  // Para el profesor
  { title: "Propuesta de Halloween: Dark Tourism", course: "todos", unit: "Programación", type: "teacher", href: "pdf/propuesta-halloween-dark-tourism.pdf", desc: "Propuesta para trabajar Halloween en 3º, 4º y Bachillerato.", pdf: true, tags: "halloween" },
  { title: "Horror Movie Project · Rubric", course: "4eso", unit: "Evaluación", type: "teacher", href: "pdf/horror-movie-rubric.pdf", desc: "Rúbrica de evaluación del proyecto.", pdf: true, tags: "halloween" },
  { title: "Musical Chairs", course: "todos", unit: "Dinámica", type: "teacher", href: "pdf/musical-chairs.pdf", desc: "Dinámica de clase de las sillas musicales.", pdf: true }
];
