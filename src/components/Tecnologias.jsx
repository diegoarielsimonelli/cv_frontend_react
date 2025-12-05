import html from "../assets/img/html-5.png";
import css from "../assets/img/css.png";
import react from "../assets/img/react.png";
import git from "../assets/img/git.png";
import ts from "../assets/img/ts.png";
import sass from "../assets/img/sass.png";
import bootstrap from "../assets/img/bootstrap.png";
import github from "../assets/img/github.png";
// nuevo import del módulo SCSS
import styles from "./Tecnologias.module.scss";

const Tecnologias = () => {
  const techs = [
    { img: html, name: "HTML" },
    { img: css, name: "CSS" },
    { img: bootstrap, name: "Bootstrap" },
    { img: git, name: "Git" },
    { img: ts, name: "TypeScript" },
    { img: sass, name: "Sass" },
    { img: react, name: "React" },
    { img: github, name: "Github" },
  ];

  return (
    <div className={styles.iconsTec}>
      {techs.map((t) => (
        <div key={t.name} className={styles.techItem}>
          <img src={t.img} className={styles.techImg} alt={`Logo ${t.name}`} />
          <p className={styles.techName}>{t.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Tecnologias;
