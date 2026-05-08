import CartItem from "../Organisms/CartItem";
import CartSummary from "../Organisms/CartSummary";
import Recomendations from "../Organisms/Recommendations";
import "./Cart.css";

import Header from "../Organisms/Header";
import Footer from "../Organisms/Footer";

const Cart = () => {

  // ejemplo temporal
  const cartItems = [
    {
      id: 1,
      title: "Pothos Tahití",
      precio: 636,
      img: "https://res.cloudinary.com/dar4sosqu/image/upload/v1773159110/Captura_de_pantalla_2026-03-10_101125_xhy654.png",
      cantidad: 1
    }
    ,{
      id: 2,
      title: "Ficus Kioto",
      precio: 1500,
      img: "https://res.cloudinary.com/dar4sosqu/image/upload/v1773159108/Captura_de_pantalla_2026-03-10_101101_gymm9e.png",
      cantidad: 1
    }
    ,  {
      id: 1,
      title: "Pothos Tahití",
      precio: 636,
      img: "https://res.cloudinary.com/dar4sosqu/image/upload/v1773159110/Captura_de_pantalla_2026-03-10_101125_xhy654.png",
      cantidad: 1
    }
    ,{
      id: 2,
      title: "Ficus Kioto",
      precio: 1500,
      img: "https://res.cloudinary.com/dar4sosqu/image/upload/v1773159108/Captura_de_pantalla_2026-03-10_101101_gymm9e.png",
      cantidad: 1
    }
  ];

  return (
    <body >
         <Header />
       <div className="cart-page">
     <h1>a</h1>

      <h1 className="cart-title">Tu carrito</h1>

      <div className="cart-container">

        {/* PRODUCTOS */}
        <div className="cart-items">
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* RESUMEN */}
        <CartSummary items={cartItems} />

      </div>

        {/* RECOMENDACIONES */}
        <Recomendations productos={cartItems} />
       </div>
       <Footer />
    </body>
  );
};

export default Cart;