import Title from '../Atoms/HeaderImage';
import Button from '../Atoms/ButtonTemp';
import './Header.css'
import { Link } from 'react-router-dom';
import HeaderImage from "../Atoms/HeaderImage";
import { FaUser, FaShoppingCart } from "react-icons/fa";

const Header = () => {

  const cartCount = 0;
  return (
    <header className="header d-flex justify-content-between align-items-center p-3 shadow">

      {/* LOGO */}
      <Link to="/">
        <HeaderImage />
      </Link>

      {/* MENU */}
      <nav className="nav-links">
        <Link to="/">Colección</Link>
        <Link to="/np">Beneficios</Link>
        <Link to="/nosotros">Nosotros</Link>
      </nav>

      {/* USER + CART */}
      <div className="user-menu">

        <Link to="/login" className="icon-btn">
          <FaUser />
          <span>Mi cuenta</span>
        </Link>

        <Link to="/cart" className="icon-btn cart">
          <FaShoppingCart />

          {cartCount > 0 && (
           <span className="cart-badge">{cartCount}</span>
           )}

        </Link>

      </div>

    </header>
  );
};

export default Header;