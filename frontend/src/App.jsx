import React, { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Testinomials from "./pages/Testinomial";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import IntroAnimation from "./components/IntroAnimation";

const App = () => {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {!introDone && (
        <IntroAnimation onFinish={() => setIntroDone(true)} />
      )}

      {introDone && (
        <div className="relative gradient text-white">
          <CustomCursor />
          {/* <ParticleBackground /> */}
          <Navbar />
          <Home />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Testinomials />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
};

export default App;