import { Outlet, useNavigation } from 'react-router';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css';
import Footer from './Components/Footer';
import Loding from "./Components/Loding";
import Navbar from './Components/Navbar';

function App() {

  const navigation = useNavigation();

  return (
    <>
      {/* Loading UI */}
      {navigation.state === "loading" && (
        <Loding />
      )}

      <Navbar />
      <ToastContainer />
      <Outlet />
      <Footer></Footer>
    </>
  );
}

export default App;
