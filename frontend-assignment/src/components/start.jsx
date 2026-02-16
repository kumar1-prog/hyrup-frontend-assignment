import React from "react";
import { motion } from "framer-motion";
import { useEffect } from 'react'
import { useState } from "react";
import image from "../assets/image.png";
import video from "../assets/bgvideo.mp4";




        
        
const rotatingWords = [
  "SKILLS SPEAKS NOT DEGREE",
  "BETTER TEAMS SMARTER HIRING",
  "LET'S SHINE TOGETHER"
];

const Start = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

 

  
   return (
  <section className="hero">

   <video className="heroVideo" autoPlay loop muted playsInline>
      <source src={video} type="video/mp4" />
   </video>

   <div className="heroOverlay"></div>
    <div className="heroContainer">
       <div className="heroLeft">
        <h1 className = 'title'>Transform The Way<br/><span className = 'title1' > You Recruit</span></h1>
       <p className='p'>
          HYRUP connects startups with top-tier talent using intelligent
          matching and seamless workflows.
        </p>

        <div className="buttons">
          <button className="primaryBtn">Get Started</button>
          <button className="secondaryBtn">Learn More</button>
        </div>
        <div >
             <h2 key={index} className="rotatingText">
          {rotatingWords[index]}</h2>
        </div>
        
      
      </div>

  
      <div className="heroRight">
        <img className="photo" src={image}></img>
        
      </div>

    </div>
  </section>

 );
};


export default Start;