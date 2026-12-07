import { useRef } from "react";
import "./App.css";
import About from "./components/About";
import Education from "./components/Education";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useSpotlight from "./hooks/useSpotlight";
import useMagnetic from "./hooks/useMagnetic";
import useTilt from "./hooks/useTilt";
import "./SiteCursorEffects.css";

function App() {
  const siteRef = useRef(null);
  useSpotlight(siteRef);
  useMagnetic(siteRef);
  useTilt(siteRef);

  return (
    <div ref={siteRef} className="site-cursor-root">
      <div className="site-cursor-spotlight" aria-hidden="true" />
      <div className="site-content">
        <Navbar />
        <Hero />
        <About />
        <Education />
        <Projects />
        <Services />
        <TechStack />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
