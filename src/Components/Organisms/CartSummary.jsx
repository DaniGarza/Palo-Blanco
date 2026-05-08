const CartSummary = ({ items }) => {

  const subtotal = items.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  return (
    <div className="cart-summary">

      <h3>Resumen</h3>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>${subtotal} MXN</span>
      </div>

      <div className="summary-row total">
        <span>Total</span>
        <span>${subtotal} MXN</span>
      </div>

      <button className="checkout-btn">
        Finalizar compra
      </button>

    </div>
  );
};

export default CartSummary;