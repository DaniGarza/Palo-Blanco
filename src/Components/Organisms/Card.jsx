
import React from 'react';
import "./Card.css"; 
import { Link } from 'react-router-dom';
import HeaderImage from "../Atoms/HeaderImagen";

const Card = ({ title, altura, imgSrc, precio, link }) => {
  return (
   <Link to ={link} target="_blank" rel="noopener noreferrer" className="card-link">
    <div className="card">

          <div className="card-img-bottom">
              <img src={imgSrc} alt="Card image" className='imagen' />
          </div>

      <div className="card-body">
      
        <h5 className="card-title">{title}</h5>
        
        <p className="card-text">{precio}</p>
        <p className="card-text">
          <small className="text-muted"> {altura}</small>
        </p>
      </div>
    </div>
    </Link>
  );
};

export default Card;
