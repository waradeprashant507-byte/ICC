import Equipment from "./components/Equipments";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Projects from "./components/Projects";
import Safety from "./components/Safety";
import WhatWeDo from "./components/WhatWeDo";
import WhoWeAre from "./components/WhoWeAre";
import Clients from "./components/Clients";
import Testimonials from "./components/Testimonials";
import Insights from "./components/Insights";
import LifeAtIcc from "./components/LifeAtIcc";
import Contact from "./components/Contact";



export default function Home() {
  return (
    <>
      <Hero />

      <WhoWeAre />

      <WhatWeDo/>

      <Industries/>

      <Projects/>

      <Equipment/>
      
      <Safety/>

      <Clients/>

      <Testimonials/>

      <Insights/>

      <LifeAtIcc/>

      <Contact/>
    </>
  );
}