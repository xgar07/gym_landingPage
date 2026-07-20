import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import NavbarComp from "./components/NavbarComp.jsx";
import HeroComp from "./components/HeroComp.jsx";
import ServiceComp from "./components/ServiceComp.jsx";
import CardComp from "./components/CardComp.jsx";
import GalleryComp from "./components/Gallerycomp.jsx";
import FooterComp from "./components/FooterComp.jsx";



function App() {

  useEffect(() => {
    AOS.init({
      duration: 800, 
      once: true, 
    });
  }, []);

  return (
    <>
      <NavbarComp />
      <HeroComp />
      <ServiceComp />
      <CardComp />
      <GalleryComp />
      <FooterComp />


    </>
  );
}

export default App;