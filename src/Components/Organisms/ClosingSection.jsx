import { Link } from 'react-router-dom';
import './ClosingSection.css';

const ClosingSection = () => {
  return (
    <section className="closing-section">
      <h2>Transforma tu espacio con naturaleza permanente</h2>
      
      <Link to="/">
      <button>Ver colección</button>
      </Link>

    </section>
  );
};

export default ClosingSection;