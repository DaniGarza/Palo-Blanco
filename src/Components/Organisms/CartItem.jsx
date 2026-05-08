const CartItem = ({ item }) => {
  return (
    <div className="cart-item">

      <img src={item.img} alt={item.title} />

      <div className="cart-info">
        <h4>{item.title}</h4>
        <p>${item.precio} MXN</p>

        <div className="cart-actions">
          <input className="quantity-input" type="number" min="1" value={item.cantidad}/>
          <button className="remove">Eliminar</button>
        </div>
      </div>

    </div>
  );
};

export default CartItem;