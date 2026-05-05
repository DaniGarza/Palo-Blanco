import "./Footer.css";
import { useEffect, useState } from "react";
import { FaInstagram, FaFacebookF, FaEnvelope, FaLeaf, FaPinterest, FaWhatsapp } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Footer = () => {

      const [visible, setVisible] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.body.offsetHeight;

      if (scrollPosition >= pageHeight - 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <footer className={`footer ${visible ? "visible" : ""}`}>

      <div className="footer-container">

        {/* Marca */}
        <div className="footer-brand">
          <h2><FaLeaf /> Palo Blanco</h2>
          <p>El detalle natural que completa tu espacio.</p>
        </div>

        {/* Información */}
        <div className="footer-column">
          <h4>INFORMACIÓN</h4>
          <ul>
            <li>
              <Link to="/nosotros">Sobre Nosotros</Link>
            </li>
            <li>Envíos</li>
            <li>Devoluciones</li>
            <li>Contacto</li>
          </ul>
        </div>

        {/* Redes */}
        <div className="footer-column">
          <h4>CONECTA</h4>

          <div className="social-icons">
            <a href="https://www.instagram.com/palo.blanco_plantas/"><FaInstagram /></a>
            <a href="https://mx.pinterest.com/PaloBlancoMX/"><FaPinterest /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

      </div>

      {/* Línea inferior */}
      <div className="footer-bottom">
        <p>© 2026 Palo Blanco. Todos los derechos reservados.</p>

        <div className="footer-links">
          <a href="#">Política de Privacidad</a>
          <a href="#">Términos de Uso</a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;