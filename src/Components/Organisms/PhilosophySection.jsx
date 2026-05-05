// Organisms/PhilosophySection.jsx

import "./PhilosophySection.css";

const PhilosophySection = () => {
  return (
    <section className="philosophy-section">

      <div className="philosophy-container">

        <div className="philosophy-image">
          <img src="https://res.cloudinary.com/dar4sosqu/image/upload/v1777477194/3e81b732e_generated_a1e8e840_weojtt.png" alt="Diseño natural Palo Blanco" />
        </div>

        <div className="philosophy-content">
          <span className="philosophy-label">
            NUESTRA FILOSOFÍA
          </span>

          <h2>
            Diseño natural, <em>sin preocupaciones</em>
          </h2>

          <p>
            Nuestra colección de plantas artificiales premium lleva la frescura
            de la naturaleza a tus espacios, sin riego ni mantenimiento.
            Cada pieza está hecha con materiales de alta calidad y textura real.
          </p>

          <p>
            Elige tranquilidad: cero alergias, cero plagas, cero estrés.
            Solo armonía, color y carácter para tu hogar, todos los días.
          </p>

        </div>

      </div>

    </section>
  );
};

export default PhilosophySection;