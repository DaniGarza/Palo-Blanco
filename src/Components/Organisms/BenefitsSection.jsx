import "./BenefitSection.css"
import 'bootstrap-icons/font/bootstrap-icons.css';

const BenefitsSection = () => {
  return (
    <section className="benefits">

      <h2>¿Por qué elegir Palo Blanco?</h2>

      <div className="benefits-grid">

        <div className="benefit-card">
          <i className="bi bi-leaf"></i>
          <h3>Sin mantenimiento</h3>
          <p>Olvídate del riego y los cuidados constantes.</p>
        </div>

        <div className="benefit-card">
          <i className="bi bi-brightness-high"></i>
          <h3>Cualquier espacio</h3>
          <p>No requiere luz natural.</p>
        </div>

        <div className="benefit-card">
          <i className="bi bi-stars"></i>
          <h3>Ultra realista</h3>
          <p>Materiales premium que imitan la naturaleza.</p>
        </div>

        <div className="benefit-card">
          <i className="bi bi-recycle"></i>
          <h3>Eco Friendly</h3>
          <p>Diseño consciente con el planeta.</p>
        </div>

      </div>

    </section>
  );
};

export default BenefitsSection;