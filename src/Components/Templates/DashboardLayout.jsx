
//import Sidebar from '../Organisms/Sidebar';
import Header from '../Organisms/Header';
import ChatArea from '../Organisms/ChatArea';
import Footer from "../Organisms/Footer";
import "./DashboardLayout.css"


const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-container">
      <div className="main-content">
        <Header />
        <main className="p-3">
          {children}
        </main>
        <div>
          
        </div>
         {/* <Footer /> */}
      </div>
    </div>
  );
};

export default DashboardLayout;

