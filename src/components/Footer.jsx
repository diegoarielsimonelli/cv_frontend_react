import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='copy'>
        <p>
          Sitio desarrollado por{" "}
          <a
            href='https://www.linkedin.com/in/diego-ariel-simonelli-87b8b986/'
            target='_blank'
            rel='noreferrer'
          >
            Diego Ariel Simonelli
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
