import { useState } from 'react';
import FormGroup from '../Molecules/FormGrup';
import "./FormLogin.css";
import Button from '../Atoms/ButtonTemp';
import { Link, useNavigate } from 'react-router-dom';

const Formlogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    correo: '',
    contrasena: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5005/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.correo,
          password: formData.contrasena
        })
      });

      const result = await response.json();

      if (response.ok) {
        navigate('/');
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert('Error de conexión');
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h2 className="login-title">Bienvenido a Palo Blanco</h2>
        <p className="login-subtitle">Inicia sesión para continuar</p>

        <form onSubmit={handleSubmit}>
          <FormGroup className="correo-form" label="Correo" type="email" name="correo" onChange={handleChange}/>
          <FormGroup className="contrasena-form" label="Contraseña" type="password" name="contrasena" onChange={handleChange}/>

          <div>
            <Button className="login-button" type="submit">Iniciar sesión</Button>
          </div>

          <div className="register-link">
            <Link to="/registrer">Crear una cuenta</Link>
          </div>
        </form>

      </div>

    </div>
  );
};

export default Formlogin;
