import Header from "../Organisms/Header";
import LoginForm from "../Organisms/FormLogin";
import "./Registrer.css"; 
import { Link } from 'react-router-dom';
import Footer from "../Organisms/Footer";

const Login = () => {
  return (
    <body>   
    

      <Header />
      <LoginForm />
      <Footer />
      
    
    
    </body>
 
  );
};

export default Login;