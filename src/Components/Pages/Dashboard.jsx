import React from 'react';
import Hero from "../Organisms/Hero";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import DashboardLayout from '../Templates/DashboardLayout';
import Card from '../Organisms/Card'; 
import "./Dashboard.css";
import { plantas } from "../../data/plantas";
import Footer from "../Organisms/Footer";

const Dashboard = () => {
  return (
    <div className="page-container">

      <DashboardLayout>

        <main className="page-content">

          <Hero />
          <div className="titulo-catalogo">     
          <h4>Nuestra Coleccion</h4>
          <h1>Lleva vida a tus espacios</h1>
          </div>

          <div className="dashboard-container">


            <div className="card-container">
              {plantas.map((planta, index) => (
                <Card
                  key={index}
                  title={planta.title}
                  imgSrc={planta.imgSrc}
                  altura={planta.altura}
                  precio={planta.precio}
                  link={planta.link}
                />
              ))}
            </div>

          </div>

        </main>

      </DashboardLayout>
 {/* <Footer /> */}
 <Footer />
      

    </div>
  );
};

export default Dashboard;



