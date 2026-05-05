import TestimonialCard from "../Molecules/TestimonialCard";
import "./TestimonialsSection.css";

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section">

      <h2>Lo que dicen nuestros espacios</h2>

      <div className="testimonials-grid">
        <TestimonialCard
          name="María G."
          comment="Mi sala se siente viva todo el año sin preocuparme por mantenimiento."
        />

        <TestimonialCard
          name="Carlos R."
          comment="Se ve increíblemente natural. Todos creen que es real."
        />

        <TestimonialCard
          name="Ana L."
          comment="Le dio elegancia inmediata a mi departamento."
        />
      </div>

    </section>
  );
};

export default TestimonialsSection;