import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NavBar from "./components/navigation/NavBar";
import Signin from "./components/auth/Signin";
import Signup from "./components/auth/Signup";
import Footer from "./components/utils/Footer";

function App() {
  return (
    <div className="min-h-[100vh] overflow-x-hidden -z-30 bg-gray-900 ">
      <NavBar />

      <div className="min-w-[96vw] w-[100vw] sm:w-[88vw] mx-auto overflow-x-hidden mt-16 ">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="signin" element={<Signin />} />
          <Route path="signup" element={<Signup />} />
          <Route path="about-us" element={<About />} />
          <Route path="contact-us" element={<Contact/>} />
        </Routes>
        <Footer/>
      </div>
      
    </div>
  );
}

export default App;
