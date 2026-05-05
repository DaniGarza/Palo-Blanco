import "./ValuesSection.css";

const values = [
  {
    icon: "bi bi-flower1",
    title: "Naturalidad",
    text: "Diseños inspirados en la belleza orgánica."
  },
  {
    icon: "bi bi-stars",
    title: "Elegancia",
    text: "Estética minimalista que eleva cualquier espacio."
  },
  {
    icon: "bi bi-house-heart",
    title: "Bienestar",
    text: "Ambientes que transmiten calma y armonía."
  },
  {
    icon: "bi bi-recycle",
    title: "Durabilidad",
    text: "Belleza que permanece todo el año."
  }
];

const ValuesSection = () => {
  return (
    <section className="values-section">
      <h2>Nuestros valores</h2>

      <div className="values-grid">
        {values.map((value, index) => (
          <div key={index} className="value-card">
            <i className={value.icon}></i>
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValuesSection;