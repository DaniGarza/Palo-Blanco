const Recommendations = ({ productos }) => {
  return (
    <section className="recommendations">

      <h3 className="recommendations-title">
        También podría gustarte
      </h3>

      <div className="recommendations-grid">
        {productos.map((producto) => (
          <div className="product-card" key={producto.id}>
            <img src={producto.img} alt={producto.title} />

            <h4>{producto.title}</h4>
            <p>${producto.precio}</p>

            <button>Agregar</button>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Recommendations;