// Datos base de la Malla Curricular de Terapia Ocupacional (UOH)
// Nota: Los prerrequisitos (prereqs) están listos para completarse según tus indicaciones.

window.MALLA_DATA = {
  titulo: "Malla Curricular — Terapia Ocupacional",
  subtitulo: "Universidad de O'Higgins (UOH) • Sistema SCT-Chile (1 SCT = 27 horas de trabajo)",
  totalSct: 300,
  areas: {
    to: { nombre: "Disciplinar TO e Intervención", color: "#2563eb" },
    practica: { nombre: "Prácticas e Internado", color: "#0d9488" },
    ciencias: { nombre: "Ciencias Biológicas y Salud", color: "#dc2626" },
    sociedad: { nombre: "Sociedad, Ética y Gestión", color: "#d97706" },
    investigacion: { nombre: "Investigación y Titulación", color: "#7c3aed" },
    formacion: { nombre: "Inglés, CFG y Electivos", color: "#475569" }
  },
  semestres: [
    { id: 1, label: "1° Semestre", year: 1 },
    { id: 2, label: "2° Semestre", year: 1 },
    { id: 3, label: "3° Semestre", year: 2 },
    { id: 4, label: "4° Semestre", year: 2 },
    { id: 5, label: "5° Semestre", year: 3 },
    { id: 6, label: "6° Semestre", year: 3 },
    { id: 7, label: "7° Semestre", year: 4 },
    { id: 8, label: "8° Semestre", year: 4 },
    { id: 9, label: "9° y 10° Semestre", year: 5, span: 2 }
  ],
  ramos: [
    // 1° Semestre (30 SCT)
    { id: "s1-principios-1", nombre: "Principios y fundamentos de TO 1", semestre: 1, sct: 6, area: "to", prereqs: [] },
    { id: "s1-habilidades-1", nombre: "Habilidades profesionales 1", semestre: 1, sct: 5, area: "to", prereqs: [] },
    { id: "s1-etica", nombre: "Ética y Bioética", semestre: 1, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s1-matematicas", nombre: "Matemáticas y Bioestadística", semestre: 1, sct: 5, area: "ciencias", prereqs: [] },
    { id: "s1-biologia", nombre: "Biología", semestre: 1, sct: 5, area: "ciencias", prereqs: [] },
    { id: "s1-sociedad-1", nombre: "Sociedad y Salud 1", semestre: 1, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s1-cfg", nombre: "CFG", semestre: 1, sct: 3, area: "formacion", prereqs: [] },

    // 2° Semestre (30 SCT)
    { id: "s2-principios-2", nombre: "Principios y fundamentos de TO 2", semestre: 2, sct: 7, area: "to", prereqs: ["s1-principios-1"] },
    { id: "s2-habilidades-2", nombre: "Habilidades profesionales 2", semestre: 2, sct: 5, area: "to", prereqs: ["s1-habilidades-1"] },
    { id: "s2-anatomia", nombre: "Anatomía", semestre: 2, sct: 6, area: "ciencias", prereqs: [] },
    { id: "s2-bioquimica", nombre: "Bioquímica", semestre: 2, sct: 5, area: "ciencias", prereqs: ["s1-biologia"] },
    { id: "s2-histologia", nombre: "Histología y Embriología", semestre: 2, sct: 4, area: "ciencias", prereqs: ["s1-biologia"] },
    { id: "s2-sociedad-2", nombre: "Sociedad y Salud 2", semestre: 2, sct: 3, area: "sociedad", prereqs: ["s1-sociedad-1"] },

    // 3° Semestre (30 SCT)
    { id: "s3-modelos-1", nombre: "Modelos de intervención de TO 1", semestre: 3, sct: 6, area: "to", prereqs: ["s2-habilidades-2", "s2-principios-2"] },
    { id: "s3-habilidades-3", nombre: "Habilidades profesionales 3", semestre: 3, sct: 5, area: "to", prereqs: ["s2-habilidades-2", "s2-principios-2"] },
    { id: "s3-curso-vida", nombre: "Curso de Vida", semestre: 3, sct: 5, area: "ciencias", prereqs: [] },
    { id: "s3-fisiologia", nombre: "Fisiología", semestre: 3, sct: 4, area: "ciencias", prereqs: ["s2-anatomia", "s2-bioquimica", "s2-histologia"] },
    { id: "s3-neurofisiologia", nombre: "Neurofisiología", semestre: 3, sct: 4, area: "ciencias", prereqs: ["s2-anatomia", "s2-bioquimica", "s2-histologia"] },
    { id: "s3-sociedad-3", nombre: "Sociedad y Salud 3", semestre: 3, sct: 3, area: "sociedad", prereqs: ["s2-sociedad-2"] },
    { id: "s3-ingles-1", nombre: "Inglés 1 / CFG", semestre: 3, sct: 3, area: "formacion", prereqs: [] },

    // 4° Semestre (30 SCT)
    { id: "s4-modelos-2", nombre: "Modelos de intervención de TO 2", semestre: 4, sct: 5, area: "to", prereqs: [] },
    { id: "s4-habilidades-4", nombre: "Habilidades profesionales 4", semestre: 4, sct: 4, area: "to", prereqs: [] },
    { id: "s4-salud-mental-cv", nombre: "Salud mental en el curso de vida", semestre: 4, sct: 4, area: "ciencias", prereqs: [] },
    { id: "s4-fisica-biomecanica", nombre: "Física y Biomecánica", semestre: 4, sct: 4, area: "ciencias", prereqs: [] },
    { id: "s4-salud-fisica-cv", nombre: "Salud física en el curso de vida", semestre: 4, sct: 4, area: "ciencias", prereqs: [] },
    { id: "s4-farmacologia", nombre: "Farmacología", semestre: 4, sct: 3, area: "ciencias", prereqs: [] },
    { id: "s4-salud-publica", nombre: "Salud pública y sistemas", semestre: 4, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s4-ingles-2", nombre: "Inglés 2 / CFG", semestre: 4, sct: 3, area: "formacion", prereqs: [] },

    // 5° Semestre (30 SCT)
    { id: "s5-estrategias-socio", nombre: "Estrategias de evaluación e intervención sociocomunitaria", semestre: 5, sct: 6, area: "to", prereqs: [] },
    { id: "s5-practicas-socio", nombre: "Prácticas integradas sociocomunitarias", semestre: 5, sct: 4, area: "practica", prereqs: [] },
    { id: "s5-salud-mental-com", nombre: "Salud mental comunitaria", semestre: 5, sct: 4, area: "ciencias", prereqs: [] },
    { id: "s5-anatomia-funcional", nombre: "Anatomía funcional", semestre: 5, sct: 5, area: "ciencias", prereqs: [] },
    { id: "s5-ddhh", nombre: "Derechos humanos, políticas y normativas", semestre: 5, sct: 5, area: "sociedad", prereqs: [] },
    { id: "s5-salud-grupos", nombre: "Salud de grupos y comunidades", semestre: 5, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s5-ingles-3", nombre: "Inglés 3 / CFG", semestre: 5, sct: 3, area: "formacion", prereqs: [] },

    // 6° Semestre (30 SCT)
    { id: "s6-estrategias-edu", nombre: "Estrategias de evaluación e intervención en educación", semestre: 6, sct: 6, area: "to", prereqs: [] },
    { id: "s6-practicas-inc", nombre: "Prácticas integradas en inclusión", semestre: 6, sct: 4, area: "practica", prereqs: [] },
    { id: "s6-ergonomia", nombre: "Ergonomía", semestre: 6, sct: 3, area: "to", prereqs: [] },
    { id: "s6-gestion-proyectos", nombre: "Gestión y metodología de proyectos", semestre: 6, sct: 4, area: "sociedad", prereqs: [] },
    { id: "s6-inclusion", nombre: "Inclusión de personas, grupos y comunidades", semestre: 6, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s6-investigacion-salud", nombre: "Investigación en Salud", semestre: 6, sct: 4, area: "investigacion", prereqs: [] },
    { id: "s6-bioetica-to", nombre: "Bioética y TO", semestre: 6, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s6-ingles-4", nombre: "Inglés 4 / CFG", semestre: 6, sct: 3, area: "formacion", prereqs: [] },

    // 7° Semestre (30 SCT)
    { id: "s7-estrategias-sm", nombre: "Estrategias de evaluación e intervención en salud mental", semestre: 7, sct: 6, area: "to", prereqs: [] },
    { id: "s7-practicas-sm", nombre: "Prácticas integradas en salud mental", semestre: 7, sct: 4, area: "practica", prereqs: [] },
    { id: "s7-ortesis", nombre: "Órtesis", semestre: 7, sct: 6, area: "to", prereqs: [] },
    { id: "s7-gestion-innovacion", nombre: "Gestión, innovación y emprendimiento", semestre: 7, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s7-electivo-1", nombre: "Electivo 1", semestre: 7, sct: 3, area: "formacion", prereqs: [] },
    { id: "s7-investigacion-to-1", nombre: "Investigación en TO 1", semestre: 7, sct: 5, area: "investigacion", prereqs: [] },
    { id: "s7-ingles-5", nombre: "Inglés 5", semestre: 7, sct: 3, area: "formacion", prereqs: [] },

    // 8° Semestre (30 SCT)
    { id: "s8-estrategias-sf", nombre: "Estrategias de evaluación e intervención en salud física", semestre: 8, sct: 6, area: "to", prereqs: [] },
    { id: "s8-practicas-sf", nombre: "Prácticas integradas en salud física", semestre: 8, sct: 4, area: "practica", prereqs: [] },
    { id: "s8-tecnologias", nombre: "Tecnologías para la inclusión", semestre: 8, sct: 5, area: "to", prereqs: [] },
    { id: "s8-liderazgo", nombre: "Liderazgo y gestión en TO", semestre: 8, sct: 3, area: "sociedad", prereqs: [] },
    { id: "s8-electivo-2", nombre: "Electivo 2", semestre: 8, sct: 4, area: "formacion", prereqs: [] },
    { id: "s8-investigacion-to-2", nombre: "Investigación en TO 2", semestre: 8, sct: 5, area: "investigacion", prereqs: [] },
    { id: "s8-ingles-6", nombre: "Inglés 6", semestre: 8, sct: 3, area: "formacion", prereqs: [] },

    // 9° y 10° Semestre (60 SCT)
    { id: "s9-internado-1", nombre: "Internado Profesional 1", semestre: 9, sct: 24, area: "practica", prereqs: [] },
    { id: "s9-internado-2", nombre: "Internado Profesional 2", semestre: 9, sct: 24, area: "practica", prereqs: [] },
    { id: "s9-proyecto-titulo", nombre: "Proyecto de Título", semestre: 9, sct: 12, area: "investigacion", prereqs: [] }
  ]
};
