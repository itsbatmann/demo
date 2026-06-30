import React, { useEffect } from "react";
import "./Residency.css";
import img from "../Asssets/Ground floor.png";
import img1 from "../Asssets/img2.jpg";
import img2 from '../Asssets/1st floor.png'
import img3 from '../Asssets/2nd floor.png'
import Transition from "../Transition/Transition";
import img4 from '../Asssets/Exterior_Cam_02.jpg'
import img5 from '../Asssets/Exterior_Cam_03.jpg'
import gsap from "gsap";
import Thankyou from "../Thankyou/Thankyou";

function Residency() {
useEffect(() => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(".welcomeh1", {
    opacity: 0,
    y: 40,
    duration: 1.2,
  })
    .from(".residency-text p", {
      opacity: 0,
      x: -40,
      duration: 1.5,
    }, "-=0.6")
    .from(".residency-image", {
      opacity: 0,
      x: 40,
      duration: 1.2,
    }, "-=0.8")
    .from(".card", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.2,
    }, "-=0.5");

}, []);

  return (
    <Transition>
      <div className="residency-container">

        <div className="resh1">
          <h2 className="welcomeh1">
            Welcome To Crans Montana Residency
          </h2>
        </div>

        <div className="residency-top">

          <div className="residency-text">
            <p>
              Crans Montana is an exclusive residential villa destination designed for those who value luxury, privacy, and refined mountain living.
           
              Nestled in the heart of breathtaking alpine landscapes, every residence is thoughtfully designed to blend modern architecture with natural surroundings, creating a seamless connection between comfort and nature.
            
              From expansive glass facades to warm natural interiors, every detail reflects elegance, sophistication, and timeless design philosophy.
            </p>
          </div>

          <div className="residency-image">
            <img src={img1} alt="crans montana" />
          </div>
        </div>

       <div className="image-row">
  <img src={img4}  alt='aaa'/>
  <img src={img5} alt='uoo'/>
</div>

  
        <div className="residency-cards">

          <div className="card">
            <img src={img} alt="yiii"/>
            <h3>Luxury Villas</h3>
            <h2>2.2cr</h2>
            <p>
              Spacious villas crafted with premium materials, offering unmatched comfort, privacy, and elegance in every corner.
            </p>
          </div>

          <div className="card">
            <img src={img2} alt="tttt"/>
            <h3>Scenic Views</h3>
            <h2>1.2cr</h2>
            <p>
              Wake up to panoramic mountain views that redefine peaceful living and connect you deeply with nature.
            </p>
          </div>

          <div className="card">
            <img src={img3} alt="ggg"/>
            <h3>Peaceful Living</h3>
            <h2>3.2cr</h2>
            <p>
              A calm, secure, and private environment designed for those who seek balance, relaxation, and refined lifestyle.
            </p>
          </div>

        </div>

       

      </div>

      <Thankyou/>
    </Transition>
  );
}

export default Residency;