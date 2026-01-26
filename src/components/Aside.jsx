import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";
import perfil from "../assets/img/foto-perfil-icono.png";

// nuevo import del módulo SCSS
import styles from "./Aside.module.scss";

const Aside = () => {
  return (
    <aside className={styles.aside}>
      <header className={styles.header}>
        <h1 className={styles.name}>Diego Ariel Simonelli</h1>
        <img
          src={perfil}
          alt='Foto CV Diego Simonelli'
          className={styles.imgCv}
        />
      </header>

      <section className={styles.perfil}>
        <h2 className={styles.sectionTitle}>Perfil</h2>
        <p>
          Soy desarrollador web con experiencia en React, enfocado en la
          creación de interfaces dinámicas, funcionales y optimizadas para
          distintos dispositivos. Me interesa especialmente el desarrollo
          Frontend y la construcción de experiencias de usuario fluidas e
          intuitivas.
        </p>
        <p>
          También tengo conocimientos básicos en Node.js, NestJS y
          Python-Django, que me permiten comprender el funcionamiento del
          backend y colaborar de forma más integral en proyectos fullstack.
        </p>
        <p>
          Mi objetivo laboral es formar parte de un equipo de trabajo donde
          pueda aplicar mis conocimientos, capacitarme y seguir creciendo
          profesionalmente dentro del área de desarrollo web.
        </p>
      </section>

      <section className={styles.contacto}>
        <h2 className={styles.sectionTitle}>Contacto</h2>
        <ul className={styles.contactList}>
          <li>
            <FaPhone /> <span className={styles.contactText}>1164788449</span>
          </li>
          <li>
            <FaEnvelope />
            <a
              className={styles.contactLink}
              href='mailto:simonellidiego@gmail.com'
            >
              simonellidiego@gmail.com
            </a>
          </li>
          <li>
            <FaLinkedin />
            <a
              className={styles.contactLink}
              href='https://www.linkedin.com/in/diego-ariel-simonelli-87b8b986/'
              target='_blank'
              rel='noreferrer'
            >
              Linkedin
            </a>
          </li>
          <li>
            <FaGithub />
            <a
              className={styles.contactLink}
              href='https://github.com/diegoarielsimonelli'
              target='_blank'
              rel='noreferrer'
            >
              Github
            </a>
          </li>
        </ul>
      </section>

      <section className={styles.idioma}>
        <h2 className={styles.sectionTitle}>Idiomas</h2>
        <p>
          Inglés: Técnico (Lectura de documentación y recursos técnicos) |
          Conversacional: Inicial.
        </p>
      </section>
    </aside>
  );
};

export default Aside;
