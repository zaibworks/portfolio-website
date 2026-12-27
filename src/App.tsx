
import {
  ArrowUpRight,
  Cat,
  Bird,
  Mail,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";

import favicon from './assets/icons/favicon.svg'
import { useState,useCallback } from "react";
import { projects } from "./data/projects";
import { skills } from "./data/skills";
import { technologies } from "./data/technologies";
import { socials } from "./data/socials";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Technologies from "./sections/Technologies";
import Projects from "./sections/Projects";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";
import Footer from "./components/layout/Footer";
import HeroAnimation from "./components/animations/HeroAnimation";
import TechMarquee from "./components/animations/TechMarguee";
import FloatingTechBackground from "./components/animations/FloadtingTechBackground";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  

  return (
<>
  {showIntro && (
    <HeroAnimation
      onComplete={() => setShowIntro(false)}
    />
  )}

  {!showIntro && (
    <main className="relative min-h-screen bg-[#050a07] text-[#e7eee9] selection:bg-[#32ef88] selection:text-black">
        <FloatingTechBackground/>
      <Navbar />

      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Technologies />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  )}
</>
  );
}

export default App;
     

   


  

