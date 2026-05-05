import Header from "../Organisms/Header";
import Hero_b from "../Organisms/Benefits-H";
import BenefitsSection from "../Organisms/BenefitsSection";
import ExperienceSection from "../Organisms/ExperienceSection";
import "./Beneficios.css";
import Footer from "../Organisms/Footer";

const Beneficios = () => {
  return (
    <>
      <Header />
      <div>
        <h1> a</h1>
      </div>
      <Hero_b />

      {/* SECCIONES FULL WIDTH */}
      <BenefitsSection />
      <ExperienceSection />
      <div><h1 className="espacio"> a</h1></div>
      <Footer /> 
    </>
  );
};

export default Beneficios;