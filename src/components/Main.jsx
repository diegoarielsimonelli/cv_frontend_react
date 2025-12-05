import Aside from "./Aside";
import Tecnologias from "./Tecnologias";
import styles from "./Main.module.scss";

const experiencias = [
  {
    id: "masterbets365",
    title: "Desarrollador Full Stack",
    company: "MasterBets365",

    responsibilities: [
      "Desarrollo de funcionalidades front-end utilizando React, enfocadas en mejorar la experiencia móvil del usuario.",
      "Refactorización y optimización de código legacy.",
      "Asistencia y revisión de código de compañeros, promoviendo buenas prácticas y colaboración técnica dentro del equipo.",
      "Desarrollo y mantenimiento de aplicaciones web internas y de cara al cliente utilizando PHP con CodeIgniter y Laravel.",
      "Implementación y mantenimiento de integraciones con múltiples pasarelas de pago internacionales (Kushki, Binance Pay, PIX, entre otras).",
    ],
    date: "Julio 2023 - Febrero 2025",
  },
  {
    id: "inove",
    title: "Profesor Carrera de Desarrollador Frontend",
    company: "INOVE",

    responsibilities: [
      "Dictado de los cursos: HTML y CSS, JavaScript y React JS",
      "Armado y dictado de clases",
      "Corrección de proyectos",
      "Seguimiento personalizado a los estudiantes",
    ],
    date: "Marzo 2022 - Actualidad",
  },
  {
    id: "fesat",
    title: "Profesor del curso Python",
    company: "FESAT",

    responsibilities: [
      "Planificación y dictado de clases",
      "Planificación de tareas y exámenes",
      "Corrección de proyectos",
      "Corrección de actividades y feedback",
    ],
    date: "Febrero 2022 - Junio 2022",
  },
  {
    id: "coder_js",
    title: 'Tutor en la materia "JavaScript"',
    company: "Coderhouse",

    responsibilities: [
      "Acompañamiento a estudiantes durante y luego de las clases",
      "Corrección de desafíos semanales",
      "Dictado de clases de apoyo",
      "Conceptos básicos, asincronía y peticiones, Git y GitHub, librerías típicas, entre otros",
    ],
    date: "Marzo 2022 - Actualidad",
  },
  {
    id: "coder_py",
    title: 'Tutor en la materia "Python"',
    company: "Coderhouse",

    responsibilities: [
      "Acompañamiento a estudiantes durante y luego de las clases",
      "Corrección de desafíos semanales",
      "Dictado de clases de apoyo",
      "CSV, pipenv, Django, Jupyter, Git, GitHub, entre otros",
    ],
    date: "Octubre 2021 - Actualidad",
  },
];

const Main = () => {
  return (
    <main className={styles.main}>
      <section className={styles.front}>
        <h2 className={styles.secciones1}>Front End Developer</h2>
        <Tecnologias />
        <Aside />
      </section>

      <section className={styles.experiencia}>
        <h2 className={styles.secciones}>Experiencia Laboral</h2>

        {experiencias.map((exp) => (
          <article key={exp.id} style={{ marginBottom: "1rem" }}>
            <h3 className={styles.title}>
              {exp.title} - <strong>{exp.company}</strong>
            </h3>

            <ul className={styles.list}>
              {exp.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
            <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              {exp.date}
            </p>
          </article>
        ))}

        {/* Educación (opcional, incluido tal como en el contenido provisto) */}
        <article style={{ marginTop: "1rem" }}>
          <h2 className={styles.secciones}>Educación</h2>

          <h3 className={styles.title}>Cursos y Carreras</h3>
          <ul className={styles.list}>
            <li>Backend con Node JS — Coderhouse (7/2022 - Finalizado)</li>
            <li>React JS — Coderhouse (9/2021 - Finalizado)</li>
            <li>JavaScript — Coderhouse (7/2021 - Finalizado)</li>
            <li>Desarrollo web — Coderhouse (5/2021 - Finalizado)</li>
            <li>
              G-Talent — Iniciate en Tecnologías Blockchain (3/2021 -
              Finalizado)
            </li>
            <li>Python de Cero a Experto (3/2021 - Finalizado)</li>
          </ul>

          <ul className={styles.list}>
            <li>
              Python — INOVE (Carrera Desarrollador Python, 2021 - Finalizado).
              Herramientas: NumPy, Flask, Matplotlib, ORM SQL, Scrum, entre
              otras.
            </li>
            <li>
              Desarrollo Frontend React — Coderhouse (10/2021 - Finalizado).
              Herramientas: HTML, CSS, SASS, Git, GitHub, Bootstrap, React,
              JavaScript.
            </li>
            <li>
              Producto — Coderhouse (7/2021 - Finalizado). Herramientas: Scrum,
              Design Thinking, medición de KPI's, UX, prototipado, entre otras.
            </li>
          </ul>
        </article>
      </section>
    </main>
  );
};

export default Main;
