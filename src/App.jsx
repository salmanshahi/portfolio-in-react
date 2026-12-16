import Header from "./Header/Header";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import { useRef } from "react";

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const mySkills = useRef(null);
  const projectRef = useRef(null);
  const contactRef = useRef(null);
  return (
    <div className="bg-[#09090F] min-h-screen">
      <Header
        homeRef={homeRef}
        aboutRef={aboutRef}
        mySkills={mySkills}
        projectRef={projectRef}
        contactRef={contactRef}
      />

      <main className="flex flex-col gap-60 ">
        <Home
          homeRef={homeRef}
          projectRef={projectRef}
          contactRef={contactRef}
        />
        <About aboutRef={aboutRef} />
        <Skills mySkills={mySkills} />
        <Projects projectRef={projectRef} />
        <Contact contactRef={contactRef} />
      </main>
    </div>
  );
}

export default App;
