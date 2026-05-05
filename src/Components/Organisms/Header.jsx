import Title from '../Atoms/HeaderImage';
import Button from '../Atoms/ButtonTemp';
import './Header.css'
import { Link } from 'react-router-dom';
import HeaderImage from "../Atoms/HeaderImage";


const Header = () => {
  return (
    <header className="header d-flex justify-content-between align-items-center p-3 shadow">
       <Link to="/">
             <HeaderImage />
      </Link>
           <Link to="/">Coleccion</Link>
           <Link to="/np">Beneficios</Link>
           <Link to="/nosotros">Nosotros</Link>
      <div className="user-menu d-flex align-items-center">
      </div>
    </header>
  );
};

export default Header;