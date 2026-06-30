import React, { useState, useEffect } from "react";

import "./Home.css";

import img from '../Asssets/img1.jpg'
import gsap from "gsap";
import Transition from "../Transition/Transition";



function Home() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowContent(true); 
    }, 1000); 
    return () => clearTimeout(timeout);
  }, []);

  return (

    <Transition>
   
      <div className="home-container">
       <img src={img} alt="" className="background-image" />

<div className={`content ${showContent ? "visible" : ""}`}>
  <h1>Crans Montana</h1>
  <h3>Luxury residential Villa</h3>
</div>
      </div>

      </Transition>
  
  );
}

export default Home;