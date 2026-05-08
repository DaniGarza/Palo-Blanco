import { useState } from 'react';
import FormGroup from '../Molecules/FormGrup';
import Button from '../Atoms/ButtonTemp';
import { Link, useNavigate } from 'react-router-dom';
import "./FormLogin.css"; // reutilizamos el mismo estilo

const FormRegister = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: '',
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
      const response = await fetch('http://localhost:5005/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: formData.nombre,
          email: formData.correo,
          password: formData.contrasena
        })
      });

      const result = await response.json();

      if (response.ok) {
        alert('Cuenta creada 🌿');
        navigate('/login');
      } else {
        alert(result.error || 'Error al registrar');
      }

    } catch (error) {
      console.error(error);
      alert('Error de conexión');
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h2 className="login-title">Crear cuenta</h2>
        <p className="login-subtitle">
          Únete a la experiencia Palo Blanco
        </p>

        <form onSubmit={handleSubmit}>

          <FormGroup
            className="form-group"
            label="Nombre"
            type="text"
            name="nombre"
            onChange={handleChange}
          />

          <FormGroup
            className="form-group"
            label="Correo"
            type="email"
            name="correo"
            onChange={handleChange}
          />

          <FormGroup
            className="form-group"
            label="Contraseña"
            type="password"
            name="contrasena"
            onChange={handleChange}
          />

          <Button className="login-button" type="submit">
            Crear cuenta
          </Button>

          <div className="register-link">
            <Link to="/login">
              ¿Ya tienes cuenta? Inicia sesión
            </Link>
          </div>

        </form>

      </div>

    </div>
  );
};

export default FormRegister;
