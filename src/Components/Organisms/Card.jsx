import React from "react";
import "./Card.css";
import { Link } from "react-router-dom";

const Card = ({ title, altura, imgSrc, precio, link }) => {

  const images = Array.isArray(imgSrc) ? imgSrc : [imgSrc];

  const multipleImages = images.length > 1;

  const carouselId = `carousel-${title.replace(/\s/g, "")}`;

  return (
    <Link to={link} target="_blank" rel="noopener noreferrer" className="card-link">
      <div className="card">

        {/* CAROUSEL */}
        <div id={carouselId} className="carousel slide card-img-bottom">

          <div className="carousel-inner">

            {images.map((img, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <img src={img} alt={title} className="imagen" />
              </div>
            ))}

          </div>

          {multipleImages && (
            <>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target={`#${carouselId}`}
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>

              <button
                className="carousel-control-next"
                type="button"
                data-bs-target={`#${carouselId}`}
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </>
          )}

        </div>

        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{precio}</p>
          <p className="card-text">
            <small className="text-muted">{altura}</small>
          </p>
        </div>

      </div>
    </Link>
  );
};

export default Card;
