

import "./StorySection.css";

const StorySection = () => {
  return (
<section className="story-section">
  <div className="story-container">

    <div className="story-content">
      <h2>Nuestra historia</h2>

      <p>
        Palo Blanco nace del deseo de llevar la serenidad de la naturaleza
        a interiores modernos. Creemos que los espacios influyen en cómo
        vivimos, descansamos y creamos recuerdos.
      </p>

      <p>
        Cada pieza fue pensada para ofrecer belleza sin esfuerzo,
        combinando diseño contemporáneo con inspiración natural.
      </p>
    </div>

    <div className="story-image">
      <img
        src="https://res.cloudinary.com/dar4sosqu/image/upload/v1777478804/664c22e2e165dc74337f13834a897980_b0l0u3.jpg"
        alt="Historia Palo Blanco"
      />
    </div>

  </div>
</section>
  );
};

export default StorySection;